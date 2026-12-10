/**
 * DEMO SCRIPT — one scripted scenario, edit freely.
 *
 * Story: a user looking for a data tool asks ChatGPT for options → ChatGPT
 * compares similar tools and recommends Fabric → ChatGPT opens Fabric's demo
 * site (preset data, no sign-up) in its built-in browser → the user says what
 * they want in the chat and the agent clicks through the demo for them →
 * the user decides. Along the way, the Fabric team learns useful signals.
 */

export const APP = {
  name: "Fabric",
  fullName: "Microsoft Fabric",
  // Optional app icon image (put the file in src/assets and import it here).
  icon: null as string | null,
  demoUrl: "fabric.microsoft.com/demo/contoso-retail",
  preset: "Contoso Retail",
  trialCta: "Start free trial",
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

export const RECOMMENDATION = `For a team doing both BI and data engineering that wants one place to work, ${APP.fullName} looks like the best fit. I can open its demo with sample data right here — no sign-up — and try things for you.`;

/* ---------- The demo site the agent clicks through ---------- */

export type Page = "home" | "workspace" | "report" | "capacity";

export type SiteState = {
  page: Page;
  loading: boolean;
  period: "all" | "quarter";
  teamSize: string;
  workload: "bi" | "eng" | "both" | null;
  estimated: boolean;
};

export const INITIAL_SITE: SiteState = {
  page: "home",
  loading: false,
  period: "all",
  teamSize: "",
  workload: null,
  estimated: false,
};

/**
 * One thing the agent does on the demo site.
 * `target` is the data-demo name of the element it moves to.
 */
export type Action =
  | { do: "open"; label: string }
  | { do: "click"; target: string; label: string; set?: Partial<SiteState> }
  | { do: "type"; target: string; label: string; text: string };

/** A signal the Fabric team learns from this session. */
export type Insight = { label: string; value: string };

export type Step = {
  stage: string; // name of this moment, shown in the insights panel
  prompt: string; // what "magic typing" types for this step
  label?: string; // short text for the follow-up suggestion chip
  status: string; // shimmering status while ChatGPT works
  thinkMs: number;
  reply: string;
  actions?: Action[]; // agent clicks on the demo site
  discovery?: boolean; // show the candidate comparison + demo suggestion
  summary?: boolean; // show the "is it a fit?" decision card
  insights: Insight[];
};

export const STEPS: Step[] = [
  {
    stage: "1 · Discovery",
    prompt: "I need a data platform for our 20-person analytics team. What are my options?",
    status: "Comparing data platforms",
    thinkMs: 2200,
    reply: "Here are four solid options for a team your size:",
    discovery: true,
    insights: [
      { label: "Came from", value: "ChatGPT recommendation" },
      { label: "Compared against", value: "Snowflake, Databricks, BigQuery" },
      { label: "Team", value: "20 people · analytics" },
    ],
  },
  {
    stage: "2 · Opened the demo",
    prompt: "Let me try the Fabric demo.",
    status: "Opening the Fabric demo",
    thinkMs: 1200,
    actions: [
      { do: "open", label: `Opened ${APP.demoUrl}` },
    ],
    reply: `I opened Fabric’s demo with sample data from ${APP.preset} — no sign-in needed. This is Fabric’s home: each card is one part of the platform, from Power BI reports to data pipelines and the warehouse, all working on the same data. What would you like to try?`,
    insights: [{ label: "Started demo", value: `No sign-up · preset: ${APP.preset}` }],
  },
  {
    stage: "3 · Tried reports",
    prompt: "Show me how my team would track sales.",
    label: "Show me how we’d track sales",
    status: "Working in the Fabric demo",
    thinkMs: 900,
    actions: [
      { do: "click", target: "card-powerbi", label: "Opened Power BI", set: { page: "workspace" } },
      { do: "click", target: "item-report", label: "Opened the “Sales overview” report", set: { page: "report" } },
      { do: "click", target: "period-quarter", label: "Filtered to last quarter", set: { period: "quarter" } },
    ],
    reply:
      "This is the Sales overview report, built on the same data as the engineering pipeline — no copying between tools. I filtered it to last quarter: revenue was $1.2M, with the West region growing fastest.",
    insights: [{ label: "Explored", value: "Power BI reports · filters" }],
  },
  {
    stage: "4 · Estimated capacity",
    prompt: "Estimate the capacity we'd need for our 20-person team.",
    label: "Estimate capacity for our team",
    status: "Working in the Fabric demo",
    thinkMs: 900,
    actions: [
      { do: "click", target: "nav-capacity", label: "Opened the Capacity estimator", set: { page: "capacity" } },
      { do: "type", target: "team-size", label: "Entered team size: 20", text: "20" },
      { do: "click", target: "workload-both", label: "Selected “BI + engineering”", set: { workload: "both" } },
      { do: "click", target: "estimate", label: "Clicked “Estimate”", set: { estimated: true } },
    ],
    reply:
      "For 20 people with both BI and engineering work, the estimator recommends an F64 capacity, with about 35% headroom for growth.",
    insights: [
      { label: "Team size", value: "20" },
      { label: "Workload", value: "BI + engineering" },
      { label: "Likely plan", value: "F64" },
    ],
  },
  {
    stage: "5 · Decision",
    prompt: "Is Fabric right for us?",
    label: "Is Fabric right for us?",
    status: "Summarizing what you tried",
    thinkMs: 1600,
    reply: "Based on what you described and what we tried in the demo, here’s how Fabric fits your team:",
    summary: true,
    insights: [
      { label: "Intent", value: "Asked for a decision — high" },
      { label: "Next step offered", value: "Free trial with demo setup" },
    ],
  },
];

/** The prompt sent when the user clicks "Try live demo". */
export const DEMO_PROMPT = STEPS[1].prompt;

/** Decision card shown for the "Is Fabric right for us?" step. */
export const FIT = {
  title: `${APP.fullName} for your team`,
  reasons: [
    "One workspace for both your BI and engineering work — no copying data between tools",
    "F64 capacity covers your 20-person team, with room to grow",
    "Works with the Microsoft 365 tools your team already uses",
  ],
  tradeoff: "If your team moves mostly toward machine learning, Databricks is worth a second look.",
  carryOver: "Your demo setup carries over to the trial.",
  secondaryCta: "Talk to sales",
};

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
 * Scripted: a prompt matching a step plays that step; anything else plays
 * the next step in the script.
 */
export function route(prompt: string, used: string[]): Step | null {
  return STEPS.find((s) => s.prompt === prompt) ?? STEPS.find((s) => !used.includes(s.prompt)) ?? null;
}
