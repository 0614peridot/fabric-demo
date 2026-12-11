/**
 * DEMO SCRIPT — one scripted scenario, edit freely.
 *
 * Story: a user with 50 separate CSV files asks ChatGPT how to combine them →
 * ChatGPT compares tools and recommends Fabric → ChatGPT opens Fabric's demo
 * (preset sample files, no sign-up) in its built-in browser → the user says
 * what they want in the chat and the agent clicks through Fabric for them:
 * create a workspace → Dataflow Gen2 → combine 50 files → clean → save to a
 * lakehouse → the user decides. Along the way, the Fabric team learns signals.
 */

export const APP = {
  name: "Fabric",
  fullName: "Microsoft Fabric",
  // Optional app icon image (put the file in src/assets and import it here).
  icon: null as string | null,
  demoUrl: "app.fabric.microsoft.com/demo",
  preset: "store-sales (50 CSV files)",
  trialCta: "Start free trial",
};

/** Similar tools ChatGPT compares during discovery. */
export const CANDIDATES = [
  {
    name: APP.fullName,
    summary: "Dataflow Gen2 combines a whole folder of files with a few clicks, then saves the result to a lakehouse.",
    bestFor: "Teams that want no-code data prep and reporting in one place.",
    recommended: true,
  },
  {
    name: "Alteryx Designer",
    summary: "Drag-and-drop desktop tool for preparing and blending data.",
    bestFor: "Analysts who build complex workflows on their own machine.",
  },
  {
    name: "Tableau Prep",
    summary: "Visual data prep that feeds Tableau dashboards.",
    bestFor: "Teams already reporting in Tableau.",
  },
  {
    name: "Python (pandas)",
    summary: "A short script can read and stack the files.",
    bestFor: "Teams with someone comfortable writing and maintaining code.",
  },
];

export const RECOMMENDATION = `To combine a folder of files without code and keep the result ready for reporting, ${APP.fullName} looks like the best fit. I can open its demo with 50 sample CSV files right here — no sign-up — and do it for you so you can see how it works.`;

/* ---------- The demo site the agent clicks through ---------- */

export type Page = "home" | "workspace" | "dataflow";
export type Panel = null | "create" | "newitem" | "getdata" | "destination";

export type SiteState = {
  page: Page;
  panel: Panel;
  loading: boolean;
  wsName: string;
  wsType: "pro" | "trial";
  search: string;
  dfSource: boolean; // folder connected
  dfCombined: boolean; // 50 files combined
  dfDateFixed: boolean;
  dfDeduped: boolean;
  dfDestination: boolean;
  published: boolean;
  busyText: string | null; // overlay text while Fabric "works"
};

export const INITIAL_SITE: SiteState = {
  page: "home",
  panel: null,
  loading: false,
  wsName: "",
  wsType: "pro",
  search: "",
  dfSource: false,
  dfCombined: false,
  dfDateFixed: false,
  dfDeduped: false,
  dfDestination: false,
  published: false,
  busyText: null,
};

/**
 * One thing the agent does on the demo site.
 * `target` is the data-demo name of the element it moves to.
 */
export type Action =
  | { do: "open"; label: string }
  | { do: "click"; target: string; label: string; set?: Partial<SiteState> }
  | { do: "type"; target: string; label: string; text: string; field: "wsName" | "search" }
  | { do: "wait"; label: string; ms: number; busyText?: string; set?: Partial<SiteState> };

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
    prompt: "We have 50 CSV files of store sales and need them in one table. What tools can do this without code?",
    status: "Comparing data prep tools",
    thinkMs: 2200,
    reply: "Here are a few good options for combining many files without code:",
    discovery: true,
    insights: [
      { label: "Came from", value: "ChatGPT recommendation" },
      { label: "Problem", value: "Combine many files" },
      { label: "Data", value: "50 CSV files · store sales" },
      { label: "Compared against", value: "Alteryx, Tableau Prep, Python" },
    ],
  },
  {
    stage: "2 · Opened the demo",
    prompt: "Let me try it in Fabric.",
    status: "Opening the Fabric demo",
    thinkMs: 1200,
    actions: [
      { do: "open", label: `Opened ${APP.demoUrl}` },
      { do: "click", target: "new-workspace", label: "Clicked “New workspace”", set: { panel: "create" } },
      { do: "type", target: "ws-name", label: "Named it “Store sales”", text: "Store sales", field: "wsName" },
      { do: "click", target: "ws-trial", label: "Chose the “Fabric Trial” workspace type", set: { wsType: "trial" } },
      { do: "click", target: "ws-apply", label: "Clicked “Apply”", set: { panel: null, page: "workspace" } },
    ],
    reply:
      "I opened Fabric’s demo — no sign-in needed — and created a workspace called “Store sales”. The 50 sample CSV files are ready to use. Want me to combine them?",
    insights: [
      { label: "Started demo", value: "No sign-up · sample files" },
      { label: "Created", value: "Workspace" },
    ],
  },
  {
    stage: "3 · Combined 50 files",
    prompt: "Combine all 50 files into one table.",
    label: "Combine all 50 files",
    status: "Working in the Fabric demo",
    thinkMs: 900,
    actions: [
      { do: "click", target: "new-item", label: "Clicked “New item”", set: { panel: "newitem" } },
      { do: "type", target: "item-search", label: "Searched for “Dataflow”", text: "Dataflow", field: "search" },
      { do: "click", target: "item-dataflow", label: "Created a Dataflow Gen2", set: { panel: null, page: "dataflow" } },
      { do: "click", target: "get-data", label: "Clicked “Get data”", set: { panel: "getdata" } },
      { do: "click", target: "source-folder", label: "Picked the sample folder (50 CSV files)", set: { panel: null, dfSource: true } },
      {
        do: "wait",
        label: "Combined 50 files into one table",
        ms: 1800,
        busyText: "Combining 50 files…",
        set: { dfCombined: true },
      },
    ],
    reply:
      "Done — Dataflow Gen2 read all 50 files from the folder and stacked them into one table: 1,248,320 rows. A “Source file” column keeps track of which store each row came from.",
    insights: [
      { label: "Tried", value: "Dataflow Gen2 · combine files" },
      { label: "Rows combined", value: "1.25M" },
    ],
  },
  {
    stage: "4 · Cleaned the data",
    prompt: "Fix the date format and remove duplicates.",
    label: "Fix dates and remove duplicates",
    status: "Working in the Fabric demo",
    thinkMs: 900,
    actions: [
      { do: "click", target: "col-date", label: "Changed “Date” to a date type", set: { dfDateFixed: true } },
      { do: "click", target: "remove-dupes", label: "Clicked “Remove duplicates”", set: { dfDeduped: true } },
    ],
    reply:
      "The Date column is now a real date, and 16,416 duplicate rows are gone. Each change is saved as a step on the right, so it runs again automatically when new files arrive.",
    insights: [{ label: "Tried", value: "Change type · remove duplicates" }],
  },
  {
    stage: "5 · Saved to a lakehouse",
    prompt: "Save the result to a lakehouse.",
    label: "Save it to a lakehouse",
    status: "Working in the Fabric demo",
    thinkMs: 900,
    actions: [
      { do: "click", target: "add-destination", label: "Clicked “Add data destination”", set: { panel: "destination" } },
      { do: "click", target: "dest-lakehouse", label: "Chose “Lakehouse”", set: { panel: null, dfDestination: true } },
      { do: "click", target: "publish", label: "Clicked “Publish”" },
      { do: "wait", label: "Published the dataflow", ms: 1600, busyText: "Publishing…", set: { published: true } },
    ],
    reply:
      "Published. The combined, cleaned table — 1,231,904 rows — is now in a lakehouse, ready for Power BI. The dataflow can refresh on a schedule as new files come in.",
    insights: [
      { label: "Completed", value: "End-to-end flow" },
      { label: "Output", value: "Lakehouse table" },
    ],
  },
  {
    stage: "6 · Decision",
    prompt: "Is Fabric right for us?",
    label: "Is Fabric right for us?",
    status: "Summarizing what you tried",
    thinkMs: 1600,
    reply: "Based on what you described and what we just did in the demo, here’s how Fabric fits:",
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
  title: `${APP.fullName} for your store data`,
  reasons: [
    "Combines all 50 files in a few clicks — no code to write or maintain",
    "Cleaning steps are saved and rerun automatically when new files arrive",
    "The result lands in a lakehouse, ready for Power BI reports",
  ],
  tradeoff: "If your team prefers to write code, a Python script can do the same job for free.",
  carryOver: "Your demo setup carries over to the trial.",
  secondaryCta: "Talk to sales",
  // Real Fabric website links (open in a new tab). Change them here if needed.
  trialUrl: "https://www.microsoft.com/en-us/microsoft-fabric/getting-started",
  salesUrl: "https://www.microsoft.com/en-us/microsoft-fabric",
};

/** Title the new chat gets in the sidebar after the first message. */
export const CHAT_TITLE = "Combine 50 CSV files";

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
