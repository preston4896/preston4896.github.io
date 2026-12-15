import {
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";
import { ChevronLeftIcon, ChevronRightIcon, CloseIcon, ExpandIcon, PlayIcon } from "~/icons/ui";
import { cx } from "~/lib/cx";
import type { TimelineMedia as Media } from "~/lib/timeline";

type TimelineMediaProps = {
  media: readonly Media[];
  /** Name of the timeline entry, used to label the carousel and the full-screen view. */
  label: string;
};

function mediaKey(item: Media): string {
  return item.kind === "youtube" ? item.videoId : item.src;
}

function clamp(value: number, last: number): number {
  return Math.min(Math.max(value, 0), last);
}

/**
 * The photos and videos of one timeline entry. A single item shows on its own; two or more
 * sit in a swipeable carousel with previous and next buttons and a position counter.
 * Frames are 16:9 when every item is a YouTube video, otherwise 4:3 with the media
 * letterboxed inside. Photos open a full-screen view with the same previous and next
 * controls; closing it returns to the entry on the slide last shown, with focus on it.
 */
export function TimelineMedia({ media, label }: TimelineMediaProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [viewing, setViewing] = useState(false);
  const focusOnReturn = useRef(false);
  const last = media.length - 1;
  const multiple = media.length > 1;
  const aspect = media.every((item) => item.kind === "youtube") ? "aspect-video" : "aspect-[4/3]";

  useEffect(() => {
    if (!viewing && focusOnReturn.current) {
      focusOnReturn.current = false;
      trackRef.current?.children[index]?.querySelector<HTMLElement>("button")?.focus();
    }
  }, [viewing, index]);

  function syncIndex() {
    const track = trackRef.current;
    if (track) {
      setIndex(Math.round(track.scrollLeft / track.clientWidth));
    }
  }

  function scrollToSlide(target: number, smooth: boolean) {
    const track = trackRef.current;
    track?.scrollTo({ left: target * track.clientWidth, behavior: smooth ? "smooth" : "auto" });
  }

  function goTo(target: number) {
    const smooth = matchMedia("(width >= 64rem) and (prefers-reduced-motion: no-preference)");
    scrollToSlide(clamp(target, last), smooth.matches);
  }

  function closeViewer(shownIndex: number) {
    setViewing(false);
    setIndex(shownIndex);
    scrollToSlide(shownIndex, false);
    focusOnReturn.current = true;
  }

  const track = (
    <div
      ref={trackRef}
      // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- a scrollable region must be keyboard reachable
      tabIndex={multiple ? 0 : undefined}
      onScroll={multiple ? syncIndex : undefined}
      className={cx(
        aspect,
        "flex rounded-sm bg-bg",
        multiple
          ? "snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          : "overflow-hidden",
      )}
    >
      {media.map((item, slide) => (
        <div
          key={mediaKey(item)}
          inert={slide !== index}
          className="size-full shrink-0 snap-center snap-always"
        >
          <MediaSlide
            item={item}
            active={!viewing && slide === index}
            onExpand={() => setViewing(true)}
          />
        </div>
      ))}
    </div>
  );

  const viewer = viewing && (
    <MediaViewer media={media} label={label} startIndex={index} onClose={closeViewer} />
  );

  if (!multiple) {
    return (
      <div>
        {track}
        {viewer}
      </div>
    );
  }

  return (
    <section aria-roledescription="carousel" aria-label={`Photos and videos: ${label}`}>
      {/* Focusable so arrow keys scroll it natively, snapping one slide at a time. */}
      {track}
      <SlideControls
        index={index}
        count={media.length}
        onStep={(step) => goTo(index + step)}
        className="mt-3"
      />
      {viewer}
    </section>
  );
}

type SlideControlsProps = {
  index: number;
  count: number;
  onStep: (step: -1 | 1) => void;
  className?: string;
};

function SlideControls({ index, count, onStep, className }: SlideControlsProps) {
  return (
    <div className={cx("flex items-center justify-center gap-4", className)}>
      <CarouselButton label="Previous" disabled={index === 0} onClick={() => onStep(-1)}>
        <ChevronLeftIcon />
      </CarouselButton>
      <p aria-live="polite" className="type-label min-w-12 text-ink-secondary tabular-nums">
        {index + 1} / {count}
      </p>
      <CarouselButton label="Next" disabled={index === count - 1} onClick={() => onStep(1)}>
        <ChevronRightIcon />
      </CarouselButton>
    </div>
  );
}

type CarouselButtonProps = {
  label: string;
  disabled: boolean;
  onClick: () => void;
  children: ReactNode;
};

function CarouselButton({ label, disabled, onClick, children }: CarouselButtonProps) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-disabled={disabled}
      onClick={disabled ? undefined : onClick}
      className="flex size-11 items-center justify-center rounded-full bg-fill text-accent transition-[background-color,color,transform] duration-200 hover:bg-surface-raised active:scale-[0.97] active:duration-100 aria-disabled:pointer-events-none aria-disabled:bg-transparent aria-disabled:text-ink-tertiary"
    >
      {children}
    </button>
  );
}

type MediaSlideProps = { item: Media; active: boolean; onExpand: () => void };

function MediaSlide({ item, active, onExpand }: MediaSlideProps) {
  switch (item.kind) {
    case "image": {
      return <ImageSlide src={item.src} alt={item.alt} onExpand={onExpand} />;
    }
    case "video": {
      return <VideoSlide src={item.src} alt={item.alt} active={active} />;
    }
    case "youtube": {
      return <YouTubeSlide key={String(active)} videoId={item.videoId} alt={item.alt} />;
    }
  }
}

function ImageSlide({ src, alt, onExpand }: { src: string; alt: string; onExpand: () => void }) {
  return (
    <button
      type="button"
      aria-label={`View full screen: ${alt}`}
      aria-haspopup="dialog"
      onClick={onExpand}
      className="group relative block size-full cursor-zoom-in"
    >
      <img
        src={src}
        alt=""
        loading="lazy"
        decoding="async"
        draggable={false}
        className="size-full object-contain"
      />
      <span className="absolute top-3 right-3 flex size-9 items-center justify-center rounded-full bg-bg text-accent shadow-sm ring-1 ring-material-edge transition-transform duration-200 group-hover:scale-105 group-active:scale-[0.97] group-active:duration-100">
        <ExpandIcon size={16} />
      </span>
    </button>
  );
}

type MediaViewerProps = {
  media: readonly Media[];
  label: string;
  startIndex: number;
  /** Called with the index of the item shown when the view closes. */
  onClose: (shownIndex: number) => void;
};

/**
 * Full-screen modal view of a card's media, opened on `startIndex`. Previous and next
 * buttons, the arrow keys, the close button, Escape and a press on the empty area around
 * the media all work as in the carousel.
 */
function MediaViewer({ media, label, startIndex, onClose }: MediaViewerProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(startIndex);
  const item = media[index];
  const last = media.length - 1;

  useEffect(() => {
    dialogRef.current?.showModal();
  }, []);

  function close() {
    dialogRef.current?.close();
  }

  function step(delta: number) {
    setIndex((current) => clamp(current + delta, last));
  }

  function onKeyDown(event: KeyboardEvent) {
    const delta = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
    if (delta !== undefined) {
      event.preventDefault();
      step(delta);
    }
  }

  function onBackdropClick(event: MouseEvent) {
    if (event.target instanceof HTMLElement && event.target.dataset["backdrop"] !== undefined) {
      close();
    }
  }

  return (
    // oxlint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions -- arrow keys page the media; Escape and the close button cover closing by keyboard
    <dialog
      ref={dialogRef}
      aria-label={`Photos and videos: ${label}`}
      onClose={() => onClose(index)}
      onKeyDown={onKeyDown}
      onClick={onBackdropClick}
      data-backdrop
      className="m-0 size-full max-h-none max-w-none bg-transparent p-0 text-ink opacity-100 transition-opacity duration-200 backdrop:bg-bg starting:opacity-0"
    >
      {/* First in order so it takes focus when the view opens. */}
      <button
        type="button"
        aria-label="Exit full screen"
        onClick={close}
        className="fixed top-4 right-4 flex size-11 items-center justify-center rounded-full bg-surface-raised text-accent ring-1 ring-material-edge transition-[background-color,transform] duration-200 hover:bg-fill active:scale-[0.97] active:duration-100 md:top-6 md:right-6"
      >
        <CloseIcon />
      </button>
      <div
        data-backdrop
        className="flex size-full flex-col gap-4 p-4 pt-18 md:px-16 md:pt-20 md:pb-8"
      >
        <div
          data-backdrop
          className="flex min-h-0 w-full flex-1 items-center justify-center [container-type:size]"
        >
          {item && <ViewerItem key={mediaKey(item)} item={item} />}
        </div>
        {media.length > 1 && <SlideControls index={index} count={media.length} onStep={step} />}
      </div>
    </dialog>
  );
}

function ViewerItem({ item }: { item: Media }) {
  switch (item.kind) {
    case "image": {
      return (
        <img
          src={item.src}
          alt={item.alt}
          decoding="async"
          className="max-h-full max-w-full rounded-sm object-contain"
        />
      );
    }
    case "video": {
      return (
        <div className="size-full">
          <VideoSlide src={item.src} alt={item.alt} active />
        </div>
      );
    }
    case "youtube": {
      return (
        <div className="aspect-video w-[min(100cqw,calc(100cqh*16/9))] overflow-hidden rounded-sm bg-bg">
          <YouTubeSlide videoId={item.videoId} alt={item.alt} />
        </div>
      );
    }
  }
}

function VideoSlide({ src, alt, active }: { src: string; alt: string; active: boolean }) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (!active) {
      videoRef.current?.pause();
    }
  }, [active]);

  return (
    // oxlint-disable-next-line jsx-a11y/media-has-caption -- owner-supplied clips have no caption files; aria-label describes each one
    <video
      ref={videoRef}
      src={src}
      aria-label={alt}
      controls
      playsInline
      preload="metadata"
      className="size-full object-contain"
    />
  );
}

/**
 * Click-to-load YouTube player: shows the video thumbnail and a play button, and loads the
 * privacy-enhanced embed only when pressed. Remounted (keyed on `active`) whenever its
 * slide leaves view or the card closes, which unloads the player and stops playback.
 */
function YouTubeSlide({ videoId, alt }: { videoId: string; alt: string }) {
  const [playing, setPlaying] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    if (playing) {
      iframeRef.current?.focus();
    }
  }, [playing]);

  if (playing) {
    return (
      <iframe
        ref={iframeRef}
        src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
        title={alt}
        allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
        allowFullScreen
        referrerPolicy="strict-origin-when-cross-origin"
        // oxlint-disable-next-line react/iframe-missing-sandbox -- the YouTube player needs scripts and its own origin's storage; the frame is cross-origin, so it cannot lift its own sandbox
        sandbox="allow-scripts allow-same-origin allow-presentation allow-popups allow-popups-to-escape-sandbox"
        className="size-full"
      />
    );
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      aria-label={`Play video: ${alt}`}
      className="group relative block size-full"
    >
      <img
        src={`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`}
        alt=""
        loading="lazy"
        decoding="async"
        className="size-full object-cover opacity-80 transition-opacity duration-200 group-hover:opacity-100"
      />
      <span className="absolute inset-0 m-auto flex size-16 items-center justify-center rounded-full bg-accent text-on-accent shadow-md transition-transform duration-200 group-hover:scale-105 group-active:scale-[0.97] group-active:duration-100">
        <PlayIcon />
      </span>
    </button>
  );
}
