import { Link } from "react-router";
import { PageContainer } from "~/components/PageContainer";
import { SectionHeading } from "~/components/SectionHeading";
import { site } from "~/content/site";

const { notFound } = site;

export function NotFoundContent() {
  return (
    <PageContainer>
      <SectionHeading as="h1" title={notFound.heading} />
      <p className="mt-8 max-w-[54ch]">{notFound.message}</p>
      <p className="mt-6">
        <Link
          to="/"
          viewTransition
          className="text-headline text-accent hover:underline focus-visible:underline"
        >
          {notFound.homeLink}
        </Link>
      </p>
    </PageContainer>
  );
}
