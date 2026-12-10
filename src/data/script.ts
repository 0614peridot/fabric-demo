/**
 * DEMO SCRIPT — edit this file to change the demo.
 *
 * Story: a user looking for a data tool asks ChatGPT for options → ChatGPT
 * compares similar tools and recommends Fabric → the user opens Fabric's
 * live demo (an MCP app) right in the chat and experiences it before deciding.
 *
 * How it maps to real MCP:
 * - APP    = the app (MCP server) ChatGPT can use.
 * - TOOLS  = the features that server offers. ChatGPT picks one per request.
 * - STEPS  = what happens for a given prompt: which tool ChatGPT calls (if any),
 *            with what details (args) pulled from the prompt, and the reply.
 */

export const APP = {
  name: "Fabric",
  fullName: "Microsoft Fabric",
  // Optional app icon image (put the file in src/assets and import it here).
  icon: null as string | null,
  developer: "Microsoft",
  description: "Try Fabric with sample data — explore the platform, estimate capacity and compare plans without leaving ChatGPT.",
  // Shown on the "Try live demo" screen.
  demoIncludes: [
    "Explore the platform with a sample company’s data",
    "Estimate the capacity your team would need",
    "Compare plans side by side",
  ],
  trialCta: "Start free trial",
};

/** Features the app's MCP server offers. `title` is the friendly name. */
export const TOOLS: Record<string, { title: string }> = {
  show_overview: { title: "Platform overview" },
  estimate_capacity: { title: "Capacity estimate" },
  compare_plans: { title: "Plan comparison" },
};

/** Similar tools ChatGPT compares during discovery. */
export const CANDIDATES = [
  {
    name: APP.fullName,
    summary: "All-in-one analytics: data engineering, warehousing, real-time and Power BI in one platform.",
    bestFor: "Teams that want everything in one place, especially on Microsoft 365.",
    recommended: true,
  },
  {
    name: "Snowflake",
    summary: "Cloud data warehouse with strong data sharing and a large partner ecosystem.",
    bestFor: "SQL-heavy teams that want to pick their own BI tools.",
  },
  {
    name: "Databricks",
    summary: "Lakehouse platform built around Spark, strong for data science and ML.",
    bestFor: "Engineering-heavy teams doing machine learning.",
  },
  {
    name: "Google BigQuery",
    summary: "Serverless warehouse on Google Cloud with pay-per-query pricing.",
    bestFor: "Teams already running on Google Cloud.",
  },
];

/** Shown after the candidate list, right above the "Try live demo" card. */
export const RECOMMENDATION = `For a team doing both BI and data engineering that wants one place to work, ${APP.fullName} looks like the best fit. You can try it live right here before you decide.`;

export type Args = Record<string, string | number>;

export type Step = {
  prompt: string; // what "magic typing" types for this step
  keywords: string[]; // if a typed prompt contains one of these, use this step
  tool: string | null; // a key of TOOLS, or null when ChatGPT answers on its own
  /** Details ChatGPT pulls out of the prompt and sends to the tool. */
  args: (prompt: string) => Args;
  discovery?: boolean; // show the candidate comparison + live demo suggestion
  status: string; // shimmering status while ChatGPT works
  thinkMs: number;
  /** Reply text. {name} is replaced with args.name. */
  reply: string;
};

const number = (text: string, fallback: number) => {
  const m = text.match(/(\d+)/);
  return m ? Number(m[1]) : fallback;
};

export const STEPS: Step[] = [
  {
    prompt: "I need a data platform for our 20-person analytics team. What are my options?",
    keywords: ["options", "alternatives", "looking for", "recommend", "which tool", "what tool", "need a data", "추천", "찾고", "어떤 툴"],
    tool: null,
    args: () => ({}),
    discovery: true,
    status: "Comparing data platforms",
    thinkMs: 2200,
    reply: "Here are four solid options for a team your size:",
  },
  {
    prompt: "Let me try the Fabric demo.",
    keywords: ["demo", "try", "overview", "show me", "features", "데모", "써보", "기능"],
    tool: "show_overview",
    args: () => ({ sample: "Contoso Retail" }),
    status: `Opening ${APP.name}`,
    thinkMs: 1600,
    reply:
      "Here’s Fabric running with a sample company’s data. Everything — pipelines, the warehouse and Power BI reports — lives in one workspace. Try asking me to estimate capacity for your team or compare plans.",
  },
  {
    prompt: "Estimate the capacity we'd need for a 20-person team.",
    keywords: ["capacity", "estimate", "how much", "people", "person", "team of", "명", "용량"],
    tool: "estimate_capacity",
    args: (p) => ({ team_size: number(p, 20), workload: "BI + engineering" }),
    status: `Asking ${APP.name}`,
    thinkMs: 1500,
    reply:
      "For a {team_size}-person team with mixed BI and engineering work, Fabric suggests an F64 capacity as a starting point. You can adjust the workload mix in the estimator above.",
  },
  {
    prompt: "Compare the plans side by side.",
    keywords: ["compare", "plan", "pricing", "price", "cost", "가격", "비교", "요금"],
    tool: "compare_plans",
    args: () => ({ plans: "F2, F64, F256" }),
    status: `Asking ${APP.name}`,
    thinkMs: 1500,
    reply: `Here are the plans side by side. Most teams your size start on F64. When you’re ready, you can start a free trial straight from the app.`,
  },
];

/** The prompt sent when the user clicks "Try live demo". */
export const DEMO_PROMPT = STEPS[1].prompt;

/** Reply when the prompt doesn't match anything. */
export const PLAIN_REPLY =
  "Happy to help! Tell me a bit about your team and what you need, and I can suggest data tools — or let you try one live.";

/** Reply when the user cancels the demo. */
export const CANCEL_REPLY = `No problem — I won’t open ${APP.name}. Let me know if you’d like to compare the other options in more detail.`;

/** Title the new chat gets in the sidebar after the first message. */
export const CHAT_TITLE = "Data platform options";

/** Empty-screen heading. */
export const GREETING = "What can I help with?";

/** Sidebar chat history (fake). */
export const HISTORY = [
  "Q3 data roadmap draft",
  "Lakehouse vs warehouse",
  "Dashboard ideas for sales",
  "Team onboarding checklist",
  "SQL query optimization",
  "Weekly report summary",
];

export const USER = { name: "Demo User", plan: "Plus", initials: "DU" };

/**
 * Decide which step (if any) a prompt triggers.
 * In real ChatGPT the AI makes this choice; here simple keyword rules stand in for it.
 */
export function route(prompt: string): Step | null {
  const exact = STEPS.find((s) => s.prompt === prompt);
  if (exact) return exact;
  const lower = prompt.toLowerCase();
  const has = (s: Step) => s.keywords.some((k) => lower.includes(k.toLowerCase()));
  // Discovery questions first, then the specific app features, then the general demo.
  const [discovery, demo, ...features] = STEPS;
  const match = [discovery, ...features.reverse(), demo].find(has);
  if (match) return match;
  if (lower.includes(`@${APP.name.toLowerCase()}`)) return demo;
  return null;
}

export function fill(template: string, args: Args) {
  return template.replace(/\{(\w+)\}/g, (_, k) => String(args[k] ?? ""));
}
