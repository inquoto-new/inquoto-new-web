export type Shape = "web" | "mobile" | "cloud" | "ai" | "design" | "security";
export type Service = {
  slug: string; shape: Shape; name: string; short: string; intro: string;
  deliverables: string[]; stack: string[]; firstStep: string;
  faqs: [string, string][];
};

export const services: Service[] = [
  {
    slug: "web-development", shape: "web", name: "Web applications",
    short: "Customer portals, internal tools and SaaS products that stay quick as they grow.",
    intro: "We build the web software your business runs on, from a first release for a new product to a careful rebuild of a system that has become hard to change.",
    deliverables: ["Product scoping and clickable prototype", "Responsive front end with accessible components", "API, database and admin tools", "Automated tests and release pipeline", "Handover documentation"],
    stack: ["Next.js", "React", "TypeScript", "Node.js", "PostgreSQL"],
    firstStep: "A working session to map your users, the jobs they need done and the smallest release worth shipping.",
    faqs: [["Can you take over an existing codebase?", "Yes. We start with a short code and infrastructure review so you know the risks before committing to changes."], ["Who owns the code?", "You do. It lives in your repository from the first week."]],
  },
  {
    slug: "mobile-apps", shape: "mobile", name: "Mobile apps",
    short: "iOS and Android apps with offline support, notifications and store release handled.",
    intro: "One team for both platforms, with native work where the device demands it. We plan for poor signal, old phones and app store review from the start.",
    deliverables: ["User flows and prototype on real devices", "iOS and Android builds", "Offline storage and sync", "Push notifications and analytics", "App Store and Play Store submission"],
    stack: ["React Native", "Swift", "Kotlin", "Expo", "Firebase"],
    firstStep: "We sketch the three screens people will open most and test them on phones before building the rest.",
    faqs: [["Cross-platform or native?", "Cross-platform suits most business apps. We recommend native when you depend heavily on camera pipelines, Bluetooth or background processing."], ["Do you handle updates after launch?", "Yes, including operating system upgrades and store policy changes."]],
  },
  {
    slug: "cloud-devops", shape: "cloud", name: "Cloud and DevOps",
    short: "Infrastructure as code, safer releases, monitoring and a cloud bill you can explain.",
    intro: "We set up and tidy cloud environments so that releasing is routine and problems show up on a dashboard before a customer reports them.",
    deliverables: ["Architecture review and migration plan", "Infrastructure defined in code", "Build and deployment pipelines", "Logging, alerting and runbooks", "Cost review"],
    stack: ["AWS", "Azure", "Docker", "Kubernetes", "Terraform"],
    firstStep: "A read-only audit of your current setup, with findings ranked by risk and effort.",
    faqs: [["Do we need Kubernetes?", "Often not. We pick the simplest platform that meets your load and your team's skills."], ["Can you migrate without downtime?", "Usually we can keep downtime very short by running old and new side by side. We confirm after the audit."]],
  },
  {
    slug: "ai-data", shape: "ai", name: "AI and data",
    short: "Search, document processing, forecasting and assistants wired into your real systems.",
    intro: "We add AI where it removes actual work, and we measure it against your own examples so you know how often it is right before anyone relies on it.",
    deliverables: ["Use case and data assessment", "Test set built from your examples", "Data pipelines and integrations", "Human review steps for risky actions", "Quality and cost monitoring"],
    stack: ["Python", "LLM APIs", "pgvector", "dbt", "Airflow"],
    firstStep: "A two week trial on one narrow task, with a clear pass mark agreed in advance.",
    faqs: [["Will our data train public models?", "We configure providers so your data is not used for training, and put that in writing as part of the design."], ["What if the accuracy is not good enough?", "Then we say so at the end of the trial, before you pay for a full build."]],
  },
  {
    slug: "ui-ux-design", shape: "design", name: "UI and UX design",
    short: "Research, flows, interface design and a design system your developers can use.",
    intro: "Design that starts with the people using the product and ends as components in code, so what you approved is what ships.",
    deliverables: ["User interviews and journey maps", "Wireframes and prototypes", "Visual design and design system", "Accessibility review", "Developer handover"],
    stack: ["Figma", "Storybook", "WCAG 2.2", "Design tokens"],
    firstStep: "We watch a few people use your current product or process and write down where they get stuck.",
    faqs: [["Can you work with our developers?", "Yes. We hand over tokens, component specs and join their reviews."], ["Do you only redesign?", "No, we also design new products from a blank page."]],
  },
  {
    slug: "qa-security", shape: "security", name: "QA and security",
    short: "Test automation, performance checks and security fixes before release day.",
    intro: "We find the failures that matter, automate the checks worth repeating and help your team close security gaps in order of risk.",
    deliverables: ["Test strategy", "Automated end to end and API tests", "Load and performance testing", "Dependency and configuration review", "Prioritised fix list"],
    stack: ["Playwright", "k6", "OWASP ASVS", "GitHub Actions"],
    firstStep: "We list the journeys that would cost you money if they broke, and test those first.",
    faqs: [["Is this a penetration test?", "It is a security review and hardening service. For a formal certified penetration test we work alongside a specialist firm of your choice."], ["Can you test software you did not build?", "Yes."]],
  },
];
