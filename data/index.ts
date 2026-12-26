// All copy on the site comes from this file. Facts are taken from the CV
// (public/Emmanuel_Omunizua_CV.pdf); keep them in sync.

export const profile = {
  name: "Emmanuel Omunizua",
  role: "React Native & Full-Stack Engineer",
  location: "Lagos, Nigeria (WAT, UTC+1)",
  summary:
    "Three years in production. At Mestra I was a primary engineer on the API and the apps for a US-founded delivery platform. I've had 60+ pull requests merged into open-source fintech and Stellar projects, from idempotent payments to a transactional outbox.",
  email: "emmanuelomunizua@gmail.com",
  cv: "/Emmanuel_Omunizua_CV.pdf",
  links: {
    github: "https://github.com/Emmanard",
    linkedin: "https://www.linkedin.com/in/emmanuel-omunizua-80b380301",
    x: "https://x.com/emmanard9?s=21",
    whatsapp: "https://wa.me/2348086804544",
  },
};

export const navItems = [
  { name: "Work", href: "#work" },
  { name: "Proof", href: "#proof" },
  { name: "Stack", href: "#stack" },
  { name: "Experience", href: "#experience" },
  { name: "Contact", href: "#contact" },
];

// `logo` is optional: drop a real logo into public/logos/ and set the path.
// Entries without one render a monogram tile instead.
export const worksWith = [
  { name: "Mestranow", logo: "/logos/mestranow.jpg" },
  { name: "Uleval Technology", logo: "/logos/uleval.jpg" },
  { name: "Vorbtech", logo: "" },
  { name: "Okike Consults", logo: "" },
  { name: "Aframp", note: "open source", logo: "/logos/aframp.webp" },
];

export const mestra = {
  title: "Mestra",
  kind: "Food delivery & logistics platform",
  role: "React Native & Full-Stack Engineer · Mestranow · Nov 2025 – Nov 2026",
  intro:
    "Three production mobile apps and the API behind them. I was a primary engineer on the API and the apps, working with the CEO, CTO, and the rest of the team. I also helped deploy the Next.js admin console and reviewed pull requests on it.",
  points: [
    "Push delivery on BullMQ with per-recipient idempotency keys, so each FCM notification was processed exactly once.",
    "Order lifecycle as a server-enforced state machine, with live dispatch to drivers over Socket.IO.",
    "Exactly-once Razorpay and RazorpayX refunds and driver payouts.",
    "Expo EAS over-the-air updates and Sentry crash monitoring across the apps.",
  ],
  stack: ["React Native", "TypeScript", "Node.js", "PostgreSQL", "Socket.IO"],
  apps: [
    {
      name: "Restaurant Owner",
      img: "/mestra-restaurant-owner.jpg",
      appStore:
        "https://apps.apple.com/us/app/mestra-restaurant-owner/id6751174158",
    },
    {
      name: "Consumer",
      img: "/mestra-consumer.jpg",
      appStore: "https://apps.apple.com/us/app/mestra/id6748778830",
      googlePlay:
        "https://play.google.com/store/apps/details?id=com.mestra.mestra_app",
    },
    {
      name: "Delivery Partner",
      img: "/mestra-delivery-partner.jpg",
      appStore:
        "https://apps.apple.com/us/app/mestra-delivery-partner/id6749651892",
    },
  ],
};

export const projects = [
  {
    title: "Mestranow Landing Page",
    tag: "Web · Company site",
    des: "Public landing site for Mestranow, the company behind the Mestra apps. I helped deploy the public site on AWS. My redesign of the app's landing, login and sign-up screens later led to the site's redesign.",
    img: "/mestranow-landing.jpg",
    stack: ["AWS"],
    links: [{ label: "Live site", href: "https://mestranow.com/" }],
  },
  {
    title: "Spotter Flights",
    tag: "Web · React, TypeScript, MUI",
    des: "Flight search for Nigeria, Africa and worldwide: live airport suggestions, price-distribution charts, and destination backdrops from Unsplash. Falls back to mock data when live fares aren't available for a route.",
    img: "/spotter-flights.jpg",
    stack: ["React", "TypeScript", "MUI", "TanStack Query", "Recharts"],
    links: [
      { label: "Live site", href: "https://spotterflights-eight.vercel.app/" },
      { label: "Code", href: "https://github.com/Emmanard/Spotterflights" },
    ],
  },
  {
    title: "GRA Foods",
    tag: "Web · Food brand site",
    des: "Brand and ordering site for a Lagos food business: wholemeal pap and soy products, a bakery menu, and WhatsApp ordering.",
    img: "/gra-foods.jpg",
    stack: ["Next.js 14", "TypeScript", "Tailwind CSS", "Framer Motion", "Vitest"],
    links: [
      { label: "Live site", href: "https://gra-food.vercel.app/" },
      { label: "Code", href: "https://github.com/Emmanard/gra-food" },
    ],
  },
  {
    title: "EventWave",
    tag: "Full stack · MERN",
    des: "Event booking with seat locking (optimistic locking plus distributed reservation), Paystack webhooks and QR tickets. 100+ concurrent sessions with zero double-bookings.",
    img: "/ew.png",
    stack: ["React", "Node.js", "MongoDB", "Paystack"],
    links: [
      { label: "Live site", href: "https://event-app-peach-six.vercel.app" },
      { label: "Code", href: "https://github.com/Emmanard/Event-App" },
    ],
  },
  {
    title: "TasteHub",
    tag: "Full stack · MERN, Redis, GraphQL",
    des: "Food ordering with Redis caching that cut query times by 60%, and a live vendor dashboard on WebSockets. 99% uptime at 30+ concurrent users.",
    img: "/th.png",
    stack: ["MERN", "Redis", "WebSockets", "GraphQL"],
    links: [
      { label: "Live site", href: "https://tastehub-main-ten.vercel.app" },
      { label: "Code", href: "https://github.com/Emmanard/TasteHub" },
    ],
  },
  {
    title: "Convowave",
    tag: "Mobile · React Native, Socket.IO",
    des: "Real-time chat with automatic reconnection, offline message queuing and Redux persistence. 85%+ Jest coverage on core components.",
    img: "/Convowave.jpg",
    stack: ["React Native", "Socket.IO", "Redux", "Jest"],
    links: [
      { label: "Code", href: "https://github.com/Emmanard/chatty-with-app" },
      {
        label: "Android APK",
        href: "https://expo.dev/artifacts/eas/jbdB4cLxLnR4wTfgBdqfju.apk",
      },
    ],
  },
  {
    title: "DevSpax",
    tag: "Web · Developer challenge platform",
    des: "Responsive layouts, the upcoming-features page and API integrations in React, Tailwind and Redux. Source is private.",
    img: "/okike-devspax.png",
    stack: ["React", "Tailwind CSS", "Redux", "Framer Motion"],
    links: [{ label: "Live site", href: "https://www.devspax.com/" }],
  },
];

export const proof = [
  { value: "3", label: "Production mobile apps shipped on iOS and Android" },
  {
    value: "0",
    label: "Double-bookings across 100+ concurrent sessions on EventWave",
  },
  { value: "68", label: "Merged open-source pull requests across 13 projects" },
  { value: "65 → 90+", label: "Lighthouse score lifted on a client web app (Vorbtech)" },
];

// Verified against GitHub (merged PRs by Emmanard, 2026-12-26): 73 merged PRs
// into 13 other public projects owned by 12 maintainers, 24 Apr to 25 Dec 2026.
// The site says 68: four Aframp PRs (1510-1513) repeat 1460-1463 on a second
// branch, and sorolens 445 is an empty duplicate of 444.
// Each description restates what the PR itself says it does.
export const openSource = {
  stats: [
    { value: "68", label: "merged pull requests" },
    { value: "13", label: "open-source projects" },
    { value: "12", label: "maintainers" },
    { value: "Apr – Dec 2026", label: "all merged" },
  ],
  allUrl:
    "https://github.com/search?q=author%3AEmmanard+is%3Apr+is%3Amerged&type=pullrequests",
  groups: [
    {
      title: "Payments reliability",
      items: [
        {
          title: "Transactional outbox for reliable event publishing",
          repo: "mobile-money",
          description:
            "Writes domain events to an outbox table in the same database transaction as the business change, then a worker publishes them with at-least-once delivery.",
          url: "https://github.com/sublime247/mobile-money/pull/2084",
        },
        {
          title: "Redlock-backed idempotency for payments and webhooks",
          repo: "mobile-money",
          description:
            "Duplicate payment and webhook requests can no longer execute twice.",
          url: "https://github.com/sublime247/mobile-money/pull/2389",
        },
        {
          title: "Single-use payment links without race conditions",
          repo: "mobile-money",
          description:
            "Marks a one-time link as used in a single atomic database update, so two payers can't both redeem it. Expired links return 410 Gone.",
          url: "https://github.com/sublime247/mobile-money/pull/2749",
        },
        {
          title: "Database pool health recovery",
          repo: "mobile-money",
          description:
            "Handles dropped Postgres connections and server restarts without crashing, draining dead connections and recovering the pool.",
          url: "https://github.com/sublime247/mobile-money/pull/2082",
        },
      ],
    },
    {
      title: "Security",
      items: [
        {
          title: "Google logins blocked under every country suffix",
          repo: "dreamshift",
          description:
            "The filter that refuses to send Google, Gmail and YouTube logins to a server only knew the .com names. It now covers domains like google.de and youtube.com.br too.",
          url: "https://github.com/dreamshiftdev/dreamshift/pull/6294",
        },
        {
          title: "Safe off-site redirects",
          repo: "Aframp",
          description:
            "Rejects javascript:, data:, non-HTTPS and credentialed URLs before the browser is sent off-site.",
          url: "https://github.com/kellymusk/Aframp/pull/1262",
        },
      ],
    },
    {
      title: "Mobile money and compliance",
      items: [
        {
          title: "M-Pesa STK Push and MTN MoMo integration",
          repo: "Aframp",
          description:
            "Mobile money providers, payment API routes with Zod validation, and country-aware payment method selection.",
          url: "https://github.com/kellymusk/Aframp/pull/206",
        },
        {
          title: "Multi-tier KYC limits",
          repo: "mobile-money",
          description:
            "Enforces daily KYC-tier limits when a transaction is created, with a clear 403 and upgrade instructions.",
          url: "https://github.com/sublime247/mobile-money/pull/1761",
        },
        {
          title: "Database audit trails",
          repo: "mobile-money",
          description:
            "Trigger-based audit logging of compliance document status changes, with records that can't be updated or deleted.",
          url: "https://github.com/sublime247/mobile-money/pull/1759",
        },
        {
          title: "Travel Rule compliance (FATF Rec 16)",
          repo: "Aframp-backend",
          description: "Travel Rule compliance in the Rust backend.",
          url: "https://github.com/kellymusk/Aframp-backend/pull/520",
        },
        {
          title: "Centralized log redaction",
          repo: "mobile-money",
          description:
            "Strips secrets and sensitive keys from logs, including nested objects and errors, to prevent leakage.",
          url: "https://github.com/sublime247/mobile-money/pull/752",
        },
      ],
    },
    {
      title: "Real-time and performance",
      items: [
        {
          title: "WebSocket server for live remittance status",
          repo: "SwiftRemit",
          description:
            "Socket.IO server with JWT auth and per-remittance rooms that pushes every status change in real time.",
          url: "https://github.com/Haroldwonder/SwiftRemit/pull/505",
        },
        {
          title: "Shared Redis cache for exchange rates",
          repo: "Aframp",
          description:
            "Replaced per-request and process-local caching with a shared Redis cache, cutting repeated upstream calls across serverless instances.",
          url: "https://github.com/kellymusk/Aframp/pull/387",
        },
        {
          title: "Caching layer and CDN integration",
          repo: "Aframp-backend",
          description:
            "Write-through invalidation, admin purge and stats endpoints, and CDN middleware with ETags.",
          url: "https://github.com/kellymusk/Aframp-backend/pull/521",
        },
      ],
    },
    {
      title: "Product and frontend",
      items: [
        {
          title: "Offline network resilience",
          repo: "Aframp",
          description:
            "Offline detection, cached page data, service-worker rate caching, and safe retries after reconnecting.",
          url: "https://github.com/kellymusk/Aframp/pull/388",
        },
        {
          title: "PWA install prompt",
          repo: "Aframp",
          description:
            "Add-to-Home-Screen banner from the second visit, with separate instructions for iOS Safari.",
          url: "https://github.com/kellymusk/Aframp/pull/571",
        },
        {
          title: "Live Stellar network status",
          repo: "Aframp",
          description:
            "Network health indicator in the wallet sidebar, polling every 60 seconds.",
          url: "https://github.com/kellymusk/Aframp/pull/778",
        },
      ],
    },
    {
      title: "Observability and tooling",
      items: [
        {
          title: "Alert deduplication and grouping engine",
          repo: "sorolens",
          description:
            "Stops a flapping contract from flooding notifications by deduplicating and grouping alerts.",
          url: "https://github.com/sorolens/sorolens/pull/454",
        },
        {
          title: "Readable Stellar contract events",
          repo: "sorolens",
          description:
            "Extends the Go indexer's decoder to vectors, maps and addresses, and stores decoded topics and values with each event.",
          url: "https://github.com/sorolens/sorolens/pull/745",
        },
        {
          title: "OpenAPI spec generated from Zod schemas",
          repo: "mobile-money",
          description:
            "Builds the API spec at runtime from the existing Zod schemas and serves it with Swagger UI.",
          url: "https://github.com/sublime247/mobile-money/pull/749",
        },
      ],
    },
  ],
};


export const skills = {
  strong: [
    "TypeScript",
    "React & Next.js",
    "React Native & Expo",
    "Node.js & Express",
    "REST API design",
    "PostgreSQL & Prisma",
    "Redis",
    "BullMQ job queues",
    "Socket.IO",
    "Zustand & React Query",
    "Payments & webhooks (Razorpay, Paystack)",
    "Security auditing",
  ],
  experienced: [
    "Tailwind CSS",
    "MUI v6",
    "Framer Motion",
    "Redux",
    "Jest & React Testing Library",
    "AWS (EC2, S3)",
    "GitHub Actions",
    "Expo EAS",
    "Sentry",
    "MongoDB",
    "GraphQL",
    "Gemini API",
    "Swift & SwiftUI",
  ],
};

export const principles = [
  {
    title: "The server decides.",
    body: "Order status changes go through an explicit allowed-transition table inside a transaction, so a client can never push an order into a state it shouldn't reach.",
  },
  {
    title: "Money and messages happen once.",
    body: "Idempotency keys on notifications, refunds and payouts, tested against real webhooks, so a retry never double-charges or double-sends.",
  },
  {
    title: "Fast UI, honest state.",
    body: "Optimistic updates with Zustand and React Query that roll back against server state. This cut redundant API calls by an estimated 40%.",
  },
  {
    title: "Ship with a safety net.",
    body: "Over-the-air updates through Expo EAS, source maps and Sentry on release, and Jest in CI, so problems surface before users report them.",
  },
  {
    title: "Async by default.",
    body: "Based in Lagos, and I've worked with US and India teams. Written updates and clear handoffs, with overlap for European and US hours.",
  },
];

export const workExperience = [
  {
    role: "React Native & Full-Stack Engineer",
    company: "Mestranow",
    period: "Nov 2025 – Nov 2026",
    kind: "Remote, contract",
    points: [
      "Grew into the primary engineer on the API and the three apps.",
      "Built on Node.js, Express, Prisma and PostgreSQL, working with the CEO, CTO, and the rest of the team.",
      "Moved all three apps from Expo push to FCM with zero downtime, reaching a 98% delivery rate.",
      "Contributed to a production security review and shipped the fixes.",
      "Helped deploy the marketing site on AWS.",
    ],
  },
  {
    role: "Freelance Full-Stack Developer",
    company: "Self-employed",
    period: "May 2025 – Present",
    kind: "Remote",
    points: [
      "Occasional client work: server-rendered Next.js and TypeScript apps with GitHub Actions and Expo EAS pipelines; caching improved API performance by 40%.",
    ],
  },
  {
    role: "Frontend Developer",
    company: "Vorbtech Innovative Solutions",
    period: "Nov 2024 – Jul 2025",
    kind: "Remote, contract",
    points: [
      "Lifted Lighthouse scores from 65 to 90+ through bundle optimization, lazy loading and code splitting.",
      "Set up Jest, React Testing Library, ESLint and Prettier standards, cutting post-release bugs by 50%.",
    ],
  },
  {
    role: "Mobile Development Intern",
    company: "Uleval Technology",
    period: "May – Dec 2024",
    kind: "Hybrid, Lagos",
    points: [
      "Cut video streaming latency on a React Native app from over 10 seconds to under 2 through caching, FFmpeg compression and CDN delivery.",
      "Added Appwrite auth, real-time sync and storage that carried 1,000+ sign-ups in the first month.",
    ],
  },
  {
    role: "Frontend Engineer",
    company: "Okike Consults",
    period: "Aug 2023 – May 2024",
    kind: "Remote, contract",
    points: [
      "Shipped responsive layouts, an upcoming-features page and API integrations on DevSpax in React, Tailwind and Redux.",
    ],
  },
];

export const education = {
  degree: "B.Eng. Computer Engineering",
  school: "Caritas University, Enugu, Nigeria",
  year: "2026",
};

export const testimonials = [
  {
    // Supplied by Prashanth Banappagari (Mestranow CTO) on 2026-10-31.
    quote:
      "Emmanuel has been one of the main engineers on Mestra, across the three apps and the API. He took on production work that had to be right - push notifications, payments and driver payouts, and the order flow - and he writes clearly enough that the rest of the team can review and plan around him. His delivery has been dependable.",
    name: "Prashanth Banappagari",
    title: "CTO, Mestranow",
  },
  {
    // Quote supplied by Mrs Adibe over message on 2026-10-27. Lightly copy-edited:
    // name spelling corrected and the website URL in brackets removed.
    quote:
      "GRA Foods wanted online visibility, since it was just starting up its operations in millet and local grains processing, so creating the website was the best option for us at the time. Through the website, we engaged quite a number of customers as they were redirected to our WhatsApp, TikTok, and Instagram pages to place orders. This generated more leads and traffic to our website. Mr Emmanuel Omunizua has been a dedicated member of our team, calm, focused and target driven. It was indeed a pleasure working with him.",
    name: "Mrs Rita Adibe",
    title: "CEO, GRA Foods",
  },
  {
    quote:
      "Working with you for the creation of  TasteHub was exceptional. Your ability to create an intuitive food discovery platform that connects our community of food enthusiasts was remarkable. The seamless user experience and customer satisfaction exceeded our expectations. Your attention to detail in building our food ordering and bookmarking system was outstanding.",
    name: "Mr Emeka",
    title: "Owner, TasteHub",
  },
  {
    quote:
      "Your work on EventWave transformed my vision into reality. The comprehensive event management system you built handles everything from user authentication to real-time event booking flawlessly. Your expertise in full-stack development and dedication to delivering a scalable solution made EventWave the success it is today.",
    name: "Mr John Zhiri",
    title: "Owner, EventWave",
  },
  {
    quote:
      "Having you as our intern frontend and mobile developer on the Bayobo betting web app was a game-changer for Uleval. Your technical skills, obedience to leadership, and ability to take charge and deliver complex betting interfaces with precision were instrumental to our success. Your professionalism and innovative approach to development truly elevated our platform.",
    name: "Mr Gbenga",
    title: "CEO, Uleval Tech",
  },
];
