export type Project = {
  slug: string; kind: "booking" | "tracking" | "field" | "store"; title: string; sector: string;
  platform: "Web" | "Mobile"; summary: string; problem: string; approach: string[]; goals: string[]; stack: string[];
};
/** Concept projects that show how we think. Replace with real client work when you have permission. */
export const projects: Project[] = [
  { slug: "clinic-booking", kind: "booking", title: "Clinic booking portal", sector: "Healthcare", platform: "Web",
    summary: "Patients pick a time in under a minute; reception stops juggling the phone.",
    problem: "Phone-only booking creates queues at opening time and leaves gaps from late cancellations.",
    approach: ["One screen for choosing a doctor and a time", "Waiting list that offers freed slots automatically", "Reminders by SMS or email with one-tap rescheduling"],
    goals: ["Fewer booking calls", "Fewer empty slots", "Accessible to older patients"], stack: ["Next.js", "PostgreSQL", "Node.js"] },
  { slug: "fleet-tracking", kind: "tracking", title: "Delivery tracking dashboard", sector: "Logistics", platform: "Web",
    summary: "Dispatchers see late deliveries first instead of hunting through spreadsheets.",
    problem: "Status lives in drivers' messages, so customers hear about delays after they happen.",
    approach: ["Live status from driver phones", "Exceptions sorted to the top", "Shareable tracking link for customers"],
    goals: ["Earlier delay warnings", "Less manual updating", "One source of truth"], stack: ["React", "Node.js", "Redis", "AWS"] },
  { slug: "field-service", kind: "field", title: "Field service app", sector: "Maintenance", platform: "Mobile",
    summary: "Technicians finish job reports on site, even without signal.",
    problem: "Paper job sheets are typed up days later, delaying invoices.",
    approach: ["Offline checklists with photos", "Customer signature on the device", "Automatic sync and invoice draft"],
    goals: ["Same-day reports", "Faster invoicing", "No lost sheets"], stack: ["React Native", "SQLite", "Firebase"] },
  { slug: "retail-storefront", kind: "store", title: "Headless retail storefront", sector: "Retail", platform: "Web",
    summary: "A fast shop front that marketing can update without a developer.",
    problem: "A slow, rigid store template makes every campaign a development ticket.",
    approach: ["Pre-rendered product pages", "Content blocks editors can rearrange", "Checkout through a trusted payment provider"],
    goals: ["Faster page loads", "Self-serve campaigns", "Simple stock sync"], stack: ["Next.js", "Headless CMS", "Stripe"] },
];
