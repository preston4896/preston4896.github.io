/**
 * Every piece of user-facing copy on the site. Components read from here and
 * hard-code nothing but UI labels (button names, accessible labels).
 */
export const site = {
  url: "https://prestonong.com",

  pages: {
    home: {
      path: "/",
      title: "Preston Ong",
      description:
        "Smart contract developer in Kuala Lumpur, open to remote roles. Five years building Automata Network's onchain TEE attestation stack.",
    },
    tech: {
      path: "/tech",
      title: "Tech — Preston Ong",
      description:
        "The languages, tools and security work behind Preston Ong's smart contract development.",
    },
    archives: {
      path: "/archives",
      title: "Archives — Preston Ong",
      description: "Writing and talks by Preston Ong.",
    },
    contact: {
      path: "/contact",
      title: "Contact — Preston Ong",
      description: "Preston Ong's resume and links.",
    },
  },

  nav: [
    { label: "Home", href: "/" },
    { label: "Tech", href: "/tech" },
    { label: "Archives", href: "/archives" },
    { label: "Contact", href: "/contact" },
  ],

  hero: {
    greeting: "Gm friends!",
    subject: "Preston",
    // Typed after "Preston ". Segments with hl: true use the highlight colour.
    phrases: [
      [{ t: "is bullish on " }, { t: "Web3", hl: true }, { t: "." }],
      [{ t: "is a " }, { t: "smart contract", hl: true }, { t: " developer." }],
      [{ t: "is based in " }, { t: "Kuala Lumpur", hl: true }, { t: "." }],
      [{ t: "is a " }, { t: "UC Davis", hl: true }, { t: " alum. #GoAggies" }],
      [{ t: "advocates for " }, { t: "tech user-friendliness", hl: true }, { t: "." }],
      [
        { t: "runs " },
        { t: "marathons", hl: true },
        { t: " and lifts " },
        { t: "weights.", hl: true },
        { t: "." },
      ],
      [{ t: "is " }, { t: "so much more", hl: true }, { t: "... :)" }],
    ],
    reducedMotionPhrase: 1, // "is a smart contract developer", shown statically under reduced motion
    srText: "Preston Ong is a smart contract developer based in Kuala Lumpur.",
    scrollCue: "About me",
  },

  about: {
    // DRAFT — will be replaced by my elevator pitch
    heading: "About",
    paragraphs: [
      "I'm a Web3 developer focused on Solidity smart contracts and the EVM. From 2021 to 2026 I worked remotely at Automata Network as the primary contributor to its onchain attestation stack: Solidity verifiers that let contracts check Intel SGX and TDX, TPM and confidential-VM attestations.",
      "I care about transparent, secure, easy and universal access to technology in the AI era, for everyone regardless of background.",
    ],
    photo: {
      src: "/headshot.webp",
      avif: "/headshot.avif",
      alt: "Portrait of Preston Ong",
      width: 560,
      height: 560,
    },
  },

  techPage: {
    heading: "Tech",
    stack: { heading: "Stack" },
    skills: { heading: "Skills" },
  },

  stack: [
    // icon: a Simple Icons slug where one exists; null → monogram tile
    { label: "Solidity", icon: "solidity" },
    { label: "Rust", icon: "rust" },
    { label: "C++", icon: "cplusplus" },
    { label: "TypeScript", icon: "typescript" },
    { label: "JavaScript", icon: "javascript" },
    { label: "Docker", icon: "docker" },
    { label: "Git", icon: "git" },
    { label: "GitHub Actions", icon: "githubactions" },
  ],

  // Subject to change
  skills: [
    {
      group: "Smart contracts",
      items: [
        "Solidity and the EVM",
        "Foundry (fuzz and invariant testing)",
        "Hardhat",
        "Solady",
        "OpenZeppelin",
        "Upgradeable proxies (UUPS, Transparent)",
        "Token standards: ERC-20, ERC-721, ERC-1155",
        "Gas optimization",
        "Solana/Anchor",
      ],
    },
    {
      group: "Security and cryptography",
      items: [
        "TEE attestation (SGX, TDX, SEV-SNP, TPM, AWS Nitro)",
        "X.509/PKI",
        "secp256r1 ECDSA",
        "ZK proofs (RISC Zero, SP1, Pico)",
        "WebAuthn",
        "Slither: Solidity Static Analyzer",
      ],
    },
  ],

  archivesPage: {
    heading: "Archives",
    blog: {
      heading: "Blog",
      empty: "No posts yet.",
      error: "The post list couldn't load.",
      errorLink: "Read my posts on Medium",
      profileUrl: "https://prestonong.medium.com",
    },
    misc: { heading: "Misc" },
  },

  posts: [
    {
      title:
        "Blockchain 101: Beyond Crypto, Introduction to the World of Decentralization (Part I)",
      url: "https://prestonong.medium.com", // TODO: direct post URL
      year: "2021",
      readingMinutes: 20,
      source: "medium",
    },
  ],

  misc: [
    {
      title: "Using zkDCAP for TEE attestation with SGX and TDX",
      meta: "Talk · ETHKL 2024 · YouTube",
      url: "https://www.youtube.com/watch?v=EsQ3m6map_M",
    },
  ],

  resume: {
    heading: "Resume",
    href: "/Preston-Ong-Resume.pdf",
    preview: {
      src: "/resume-preview.webp",
      width: 794,
      height: 1123,
      alt: "First page of Preston Ong's resume",
    },
    updated: "Nov 2026",
  },

  contact: {
    pageHeading: "Contact",
    heading: "Links",
    intro:
      "Open to remote roles in smart contract development, security and developer relations. Email is the fastest way to reach me.",
    links: [
      {
        kind: "email",
        label: "Email",
        href: "mailto:preston4896@me.com",
      },
      {
        kind: "github",
        label: "GitHub",
        href: "https://github.com/preston4896",
      },
      {
        kind: "linkedin",
        label: "LinkedIn",
        href: "https://linkedin.com/in/prestonong",
      },
      { kind: "x", label: "X", href: "https://x.com/0xPrestonOng" }, // TODO: confirm handle
    ],
  },

  person: {
    name: "Preston Ong",
    jobTitle: "Smart contract developer",
    sameAs: [
      "https://github.com/preston4896",
      "https://linkedin.com/in/prestonong",
      "https://prestonong.medium.com",
      "https://x.com/0xPrestonOng",
    ],
  },

  ogImage: { src: "/og.png", alt: "Preston Ong, smart contract developer in Kuala Lumpur" },

  footer: { credit: "Built with ❤️ by Preston Ong and Claude Code" },

  notFound: {
    title: "Not found — Preston Ong",
    description: "This page doesn't exist.",
    heading: "Page not found",
    message: "The page you're looking for doesn't exist or has moved.",
    homeLink: "Back to home",
  },
} as const;

export type Site = typeof site;
export type PageKey = keyof Site["pages"];
export type Phrase = Site["hero"]["phrases"][number];
export type ContactLink = Site["contact"]["links"][number];
export type StackItem = Site["stack"][number];
