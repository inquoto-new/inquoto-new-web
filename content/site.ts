/** Edit this file to change company details used across the whole site. */
export const site = {
  name: "Inquato",
  description: "Inquato designs, builds and runs web apps, mobile apps and cloud systems.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.example.com",
  // Replace with your real details. Empty values are hidden on the site.
  email: "hello@example.com",
  careersEmail: "careers@example.com",
  phone: "",
  address: "",
  socials: [] as { label: string; href: string }[],
};

export const nav = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "Insights", href: "/insights" },
  { label: "About", href: "/about" },
];

/** These sections stay hidden until you add real entries. */
export const testimonials: { quote: string; name: string; role: string }[] = [];
export const team: { name: string; role: string; bio: string; photo?: string }[] = [];
export const openings: { title: string; type: string; location: string; summary: string }[] = [];
