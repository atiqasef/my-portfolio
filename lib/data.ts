export const SITE_URL = "https://atiqasef.vercel.app";

export const siteConfig = {
  name: "Atiq Asef",
  title: "Full Stack Web Developer",
  company: "Atiq Asef",
  location: "Dhaka, Bangladesh",
  email: "atiqasef19@gmail.com",
  website: SITE_URL,
  booking: "https://cal.com/atiq-dev",
  linkedin: "https://www.linkedin.com/in/atiqasef",
  github: "https://github.com/atiqasef",
  fiverr: "https://www.fiverr.com/atiqasef",
  /** Web3Forms access key. Public by design: it only allows sending to the inbox it was created for. */
  web3formsKey: "3f539c6b-49e9-4a17-9c68-a5bb5d5a565f",
  cv: "/Atiq-Asef-CV.pdf",
  tagline: "Building fast, scalable, and beautiful web applications.",
  intro:
    "I build full-stack apps with Next.js and TypeScript, and custom shipping and payment plugins for WooCommerce stores.",
  bio: [
    "I'm Atiq Asef, a full-stack developer in Dhaka, Bangladesh. I freelance full-time, mostly for store owners and small businesses abroad.",
    "I studied English Literature and taught myself to code. The degree still helps: I write clear messages, ask questions early, and tell you if something will take longer than planned.",
    "I started with WooCommerce plugins and shipping integrations. These days I also build complete web apps, from the database to the interface, with Next.js, TypeScript and Node.js.",
  ],
};

export const journey = [
  {
    year: "2017 — 2022",
    title: "English Literature, National University",
    desc: "Honours degree in English.",
  },
  {
    year: "2022",
    title: "Started learning web development",
    desc: "Taught myself HTML, CSS and JavaScript.",
  },
  {
    year: "2023",
    title: "First freelance projects",
    desc: "Started on Fiverr with WooCommerce shipping integrations for UPS, FedEx and other carrier APIs.",
  },
  {
    year: "2024 — 2026",
    title: "Full-stack work and full-time freelancing",
    desc: "Kept building custom WooCommerce plugins, shipping integrations (DHL, UPS, USPS, Shippo) and payment fixes for clients abroad. Moved into full-stack work with Next.js, TypeScript and Node.js, built SYLQEN, Ledger, Billr, RentNest and ClientHunts, and started freelancing full-time in May 2026.",
  },
];

/** Grouped skill lists — only confirmed tools. */
export const skillGroups = [
  {
    label: "Frontend",
    items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vitest"],
  },
  {
    label: "Backend",
    items: ["Node.js", "MongoDB", "PostgreSQL", "Prisma", "Drizzle", "REST APIs"],
  },
  {
    label: "Commerce & integrations",
    items: [
      "WordPress",
      "WooCommerce",
      "PHP",
      "Payment gateways",
      "Shipping APIs (DHL, UPS, USPS, Shippo)",
    ],
  },
];

export const projects = [
  {
    title: "SYLQEN",
    description:
      "Multi-tenant business platform for customers, projects, invoices and payments. Each workspace's data is isolated on the server, with owner, member and viewer roles and a read-only demo.",
    stack: ["Next.js", "TypeScript", "MongoDB", "Better Auth", "Tailwind CSS", "Vitest"],
    image: "/projects/sylqen-preview.png",
    live: "https://sylqen.vercel.app",
    github: "https://github.com/atiqasef/SYLQEN",
  },
  {
    title: "Ledger",
    description:
      "Billing dashboard that turns orders into invoices and tracks what is still owed. Includes invoice PDFs, a customer portal, Stripe Checkout and reports.",
    stack: ["Next.js", "TypeScript", "MongoDB", "Better Auth", "Stripe", "Tailwind CSS"],
    image: "/projects/ledger-preview.png",
    live: "https://business-dashboard-atiq.vercel.app",
    github: "https://github.com/atiqasef/business-dashboard",
  },
  {
    title: "Billr",
    description:
      "Invoicing app for Bangladeshi freelancers. Bill clients abroad, add a Mushak-6.3 VAT challan, and export the invoice as a PDF.",
    stack: ["Next.js", "TypeScript", "Neon Postgres", "Drizzle", "Better Auth"],
    image: "/projects/billr-preview.png",
    live: "https://billr-woad.vercel.app",
    github: "https://github.com/atiqasef/billr",
  },
  {
    title: "RentNest",
    description:
      "Rental marketplace for Bangladesh with separate dashboards for tenants, landlords and admins. Built together with Ikhtiaj Arif.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Stripe"],
    image: "/projects/rentnest-preview.jpg",
    live: "https://rent-nest-client-flame.vercel.app",
    github: "https://github.com/atiqasef/rent-nest-client",
  },
  {
    title: "ClientHunts",
    description:
      "A tool I built for my own freelancing. It searches Google Places and the web for businesses that may need a developer.",
    // TODO: Add tech stack once confirmed (ClientHunts repo not publicly readable).
    stack: [] as string[],
    image: "/projects/clienthunts-preview.jpg",
    live: "https://clienthunts.vercel.app",
    // Private repo — hide GitHub in UI.
  },
];

export const services = [
  {
    title: "Full-stack web apps",
    desc: "Dashboards, admin panels, booking and billing tools. I handle the database, API, interface and deployment with Next.js and TypeScript.",
  },
  {
    title: "WooCommerce plugins",
    desc: "Custom plugins, checkout and cart changes, and fixes for stores that have outgrown off-the-shelf extensions.",
  },
  {
    title: "Shipping integrations",
    desc: "Live rates, labels and tracking from DHL, UPS, USPS or Shippo inside your store.",
  },
  {
    title: "Payments",
    desc: "Stripe, PayPal, SSLCommerz and other gateways: new integrations, and repairs when checkout stops working.",
  },
  {
    title: "Fixing existing apps",
    desc: "Bugs, failed deployments and half-finished React or Next.js projects, including ones built with AI tools.",
  },
];
