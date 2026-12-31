export type Post = { slug: string; title: string; summary: string; minutes: number; body: { h?: string; p: string }[] };
export const posts: Post[] = [
  { slug: "scope-a-first-release", title: "How to scope a first release that actually ships", summary: "Cut by user journey, not by feature list.", minutes: 4,
    body: [{ p: "Most first releases slip because the scope is a list of features with no order. Start instead with one person and one job they need to finish." },
      { h: "Draw the whole journey", p: "Write every step from arriving to finishing. Build the thinnest version of each step. A plain screen that completes the journey teaches you more than one polished screen that leads nowhere." },
      { h: "Park, don't delete", p: "Keep a visible list of what you postponed and why. Stakeholders accept a cut far more easily when they can see it has not been forgotten." },
      { h: "Set an exit test", p: "Decide before building what real users must be able to do for the release to count as done." }] },
  { slug: "rebuild-or-repair", title: "Rebuild or repair? Questions to ask first", summary: "A rewrite is rarely the cheapest way out of old software.", minutes: 5,
    body: [{ p: "Old code is frustrating, but it also holds years of business rules that nobody wrote down." },
      { h: "Where does it hurt?", p: "If changes are slow in two or three areas, replace those areas behind a stable interface and leave the rest alone." },
      { h: "Can you still deploy it?", p: "If nobody can build and release the system reliably, fix that first. It lowers the risk of every later choice." },
      { h: "When a rebuild is right", p: "An unsupported platform, a data model that contradicts how the business now works, or security gaps that cannot be patched are good reasons. Even then, move users across in stages." }] },
  { slug: "trusting-ai-features", title: "Before you trust an AI feature, build a test set", summary: "Fifty real examples beat any demo.", minutes: 3,
    body: [{ p: "A demo shows the model on a good day. Your users will bring every other kind of day." },
      { h: "Collect real cases", p: "Gather examples from your own tickets or documents, including the awkward ones, and write down the answer you expect for each." },
      { h: "Score every change", p: "Run the set after each prompt, model or data change. You will notice regressions before customers do." },
      { h: "Keep a person in the loop", p: "For anything costly or irreversible, let software prepare the action and a person approve it." }] },
];
