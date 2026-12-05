/**
 * User-facing copy on the site, apart from the markdown in `app/content/`: the About
 * text (`about-me.md`), the timeline items (`timeline/<month>-<year>.md`) and the
 * projects (`projects/*.md`).
 * Components read from here and hard-code nothing but UI labels (button names,
 * accessible labels).
 */
export const site = {
  url: "https://prestonong.com",

  pages: {
    home: {
      path: "/",
      title: "Preston Ong",
      description:
        "Preston Ong's personal website, portfolio and blog. Web3 developer based in Kuala Lumpur.",
    },
    tech: {
      path: "/tech",
      title: "Tech — Preston Ong",
      description:
        "The languages, tools and security work behind Preston Ong's smart contract development.",
    },
    portfolio: {
      path: "/portfolio",
      title: "Portfolio — Preston Ong",
      description: "Projects and blog posts by Preston Ong.",
    },
    projects: {
      path: "/projects",
      title: "Projects — Preston Ong",
      description: "Every project by Preston Ong.",
    },
    blog: {
      path: "/blog",
      title: "Blog — Preston Ong",
      description: "Every blog post by Preston Ong.",
    },
    contact: {
      path: "/contact",
      title: "Contact — Preston Ong",
      description: "Preston Ong's resume and contact information.",
    },
  },

  // children: the item's submenu; its link stays current on any child page
  nav: [
    {
      label: "Home",
      href: "/",
      children: [
        { label: "About me", href: "/#about" },
        { label: "Timeline", href: "/#timeline" },
      ],
    },
    { label: "Tech", href: "/tech" },
    {
      label: "Portfolio",
      href: "/portfolio",
      children: [
        { label: "Projects", href: "/projects" },
        { label: "Blog", href: "/blog" },
      ],
    },
    { label: "Contact", href: "/contact" },
  ],

  hero: {
    greeting: "Gm friends!",
    subject: "Preston",
    // Typed after "Preston ". Segments with hl: true use the highlight colour.
    phrases: [
      [{ t: "#BUIDLs on " }, { t: "Web3", hl: true }, { t: "." }],
      [{ t: "is also a " }, { t: "#BODYBUIDLER", hl: true }, { t: "." }],
      [
        { t: "is open to new " },
        { t: "roles ", hl: true },
        { t: "and " },
        { t: "opportunities", hl: true },
        { t: "." },
      ],
      [{ t: "has worked as a " }, { t: "Solidity", hl: true }, { t: " developer." }],
      [{ t: "is based in " }, { t: "Kuala Lumpur", hl: true }, { t: "." }],
      [{ t: "is a " }, { t: "UC Davis", hl: true }, { t: " alum. #GoAggies" }],
      [{ t: "advocates for " }, { t: "tech user-friendliness", hl: true }, { t: "." }],
      [{ t: "is " }, { t: "so much more", hl: true }, { t: "... :)" }],
    ],
    reducedMotionPhrase: 2, // if reduce-motion is enabled, use this phrase index instead of cycling through all phrases
    srText: "Preston Ong is a smart contract developer based in Kuala Lumpur.",
    scrollCue: "About me",
  },

  about: {
    heading: "About me",
    photo: {
      src: "/headshot.webp",
      avif: "/headshot.avif",
      alt: "Portrait of Preston Ong",
      width: 560,
      height: 560,
    },
    nextCue: "Timeline",
  },

  timeline: {
    heading: "Timeline",
    topCue: "Top",
  },

  techPage: {
    heading: "Tech",
    stack: { heading: "Programming languages and tooling" },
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

  skills: [
    {
      group: "Smart contracts",
      items: [
        "Solidity",
        "Foundry (fuzz and invariant testing)",
        "Hardhat",
        "Upgradeable proxies (UUPS, Transparent)",
        "Token standards: ERC-20, ERC-721, ERC-1155",
        "Account Abstraction: ERC-4337, EIP-7702",
        "Gas optimization",
        "Solana and Anchor",
        "General Purpose zkVM (RISC Zero, SP1, Pico)",
      ],
    },
    {
      group: "Security and cryptography",
      items: [
        "Slither: Solidity Static Analyzer",
        "TEE attestation (SGX, TDX, SEV-SNP, TPM, AWS Nitro)",
        "X.509/PKI",
        "ECDSA",
        "Groth16 zkSNARKs",
        "WebAuthn",
      ],
    },
  ],

  portfolioPage: {
    heading: "Portfolio",
    showAll: "Show all",
    projects: { heading: "Projects", showAllContext: "projects" },
    blog: {
      heading: "Blog",
      showAllContext: "posts",
      empty: "No posts yet.",
      error: "The post list couldn't load.",
      errorLink: "Read my posts on Medium",
      profileUrl: "https://prestonong.medium.com",
    },
  },

  posts: [
    {
      title:
        "Blockchain 101: Beyond Crypto, Introduction to the World of Decentralization (Part I)",
      url: "https://prestonong.medium.com/blockchain-101-part-i-1cdef73c4bfd",
      year: "2021",
      readingMinutes: 19,
      source: "medium",
    },
    {
      title:
        "Blockchain 101: Beyond Crypto, Introduction to the World of Decentralization (Part II)",
      url: "https://prestonong.medium.com/blockchain-101-part-ii-f557c4bcbde8",
      year: "2021",
      readingMinutes: 10,
      source: "medium",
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
    updated: "Dec 2026",
  },

  contact: {
    pageHeading: "Contact",
    heading: "Social links",
    intro:
      "Open to roles in smart contract development, auditing or developer relations. Please do not hesitate to reach out via email or follow me on my socials! 😎",
    links: [
      {
        kind: "email",
        label: "preston4896@me.com",
        href: "mailto:preston4896@me.com",
      },
      {
        kind: "github",
        label: "@preston4896",
        href: "https://github.com/preston4896",
      },
      {
        kind: "linkedin",
        label: "@prestonong",
        href: "https://linkedin.com/in/prestonong",
      },
      { kind: "x", label: "@0xPrestonOng", href: "https://x.com/0xPrestonOng" },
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

  ogImage: { src: "/og.png", alt: "Preston Ong, smart contract developer, with his portrait" },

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
