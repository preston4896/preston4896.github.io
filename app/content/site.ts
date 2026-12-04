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
        "Preston Ong's personal website, portfolio and blog. Web3 developer based in Kuala Lumpur.",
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
      description: "Blog posts, talks at conferences and other achievements by Preston Ong.",
    },
    contact: {
      path: "/contact",
      title: "Contact — Preston Ong",
      description: "Preston Ong's resume and contact information.",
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
    paragraphs: [
      "I am a software engineer with experience in building Solidity smart contracts and familiarity with the EVM ecosystem.",
      "From 2021 to 2026, I worked at Automata Network as the primary contributor to its onchain attestation stack: Solidity verifiers that let contracts check Intel SGX and TDX, TPM and other confidential-VM attestations.",
      "During this period working as a developer in Web3, I have learned about numerous instances of Web3-related attacks, resulting in significant loss of funds.",
      "Such attacks affect a wide range of users: from everyday users to sophisticated developers. No matter how technically savvy a user is, we cannot fully eliminate the human part of the vulnerability that is exploitable with social engineering.",
      "This has led me to believe that we should shift our focus from building to educating users about safe use of technology.",
      "I care about transparent, secure, easy and universal access to technology, for everyone regardless of background.",
      "As someone with expertise in this field, I believe I would make a great fit at the intersection of technology and education, and I am open to opportunities in this space.",
    ],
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
    // Newest first. Leave description or url empty to hide that part of the item.
    items: [
      {
        year: "2026",
        month: "September",
        title: "Participated in ETH Global Tokyo 2026 Hackathon",
        description:
          "Built a decentralized reputation-based contract platform, known as ReputePay with World ID and ENS integration. Still a work in progress.",
        url: "https://ethglobal.com/showcase/repute-pay-v5ash",
      },
      {
        year: "2025",
        month: "April",
        title: "Speaker at ETH Taipei 2025",
        description:
          "Led a workshop on how to perform Intel DCAP quote verification with Automata DCAP Attestation contracts and SDKs",
        url: "https://x.com/EthTaipei/status/1901588671008235936/photo/1",
      },
      {
        year: "2024",
        month: "November",
        title: "Speaker at Threshold Summit by DRAND in conjunction with Devcon 6 SEA",
        description: "Presented on how to protect against replay attacks with Automata VRF.",
        url: "https://x.com/AutomataNetwork/status/1856230915720261922",
      },
      {
        year: "2024",
        month: "October",
        title: "Speaker at ETHKL 2024",
        description: "Using zkDCAP for TEE attestation with SGX and TDX",
        url: "https://www.youtube.com/watch?v=EsQ3m6map_M",
      },
      {
        year: "2023",
        month: "January",
        title:
          'Participated and won "Best Infrastructure Solution" at Polygon @ The Pit in Singapore',
        description:
          "Built a PoC where Web3 wallets can be authenticated with device built-in authenticator, such as Apple Face ID etc.",
        url: "",
      },
      {
        year: "2021",
        month: "April",
        title: "Joined Automata Network",
        description: "",
        url: "",
      },
      {
        year: "2020",
        month: "June",
        title: "Graduated from University of California, Davis",
        description: "Bachelor of Science in Computer Science, with a minor in Economics",
        url: "/UCDiploma.JPG",
      },
    ],
  },

  techPage: {
    heading: "Tech",
    stack: { heading: "Programming languages and toolings" },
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
export type TimelineItem = Site["timeline"]["items"][number];
