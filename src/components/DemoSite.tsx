import type { ReactNode } from "react";
import { APP, SiteState } from "../data/script";
import "./DemoSite.css";

/**
 * Fabric's demo (preset data, no sign-up), as it appears inside ChatGPT's
 * browser. Elements the agent clicks have a data-demo name.
 * Product icons are simple stand-ins — swap in official assets when available.
 */

/* ---------- Data ---------- */

const EXPERIENCES = [
  {
    id: "powerbi",
    name: "Power BI",
    text: "Find insights, track progress, and make decisions faster using rich visualizations.",
    tone: "warm",
  },
  {
    id: "realtime",
    name: "Real-Time Intelligence",
    text: "Quickly ingest your streaming data into a storage system with indexing and partitioning for low-latency, high-performance analysis. Then, use your analyses to alert users or kick-off workflows.",
    tone: "blue",
  },
  {
    id: "factory",
    name: "Data Factory",
    text: "Solve complex data ingestion, transformation, and orchestration scenarios using cloud-scale data movement and data transformation services.",
    tone: "green",
  },
  {
    id: "engineering",
    name: "Synapse Data Engineering",
    text: "Create a lakehouse and operationalize your workflow to build, transform, and share your data estate.",
    tone: "blue",
  },
  {
    id: "science",
    name: "Synapse Data Science",
    text: "Unlock powerful insights using AI and machine learning technology.",
    tone: "blue",
  },
  {
    id: "warehouse",
    name: "Synapse Data Warehouse",
    text: "Scale up your insights by storing and analyzing data in a secure SQL warehouse. Benefit from top-tier performance at petabyte scale in an open-data format.",
    tone: "blue",
  },
] as const;

const REGIONS = {
  all: [
    { name: "West", value: 1.6 },
    { name: "East", value: 1.3 },
    { name: "Central", value: 0.8 },
    { name: "South", value: 0.5 },
  ],
  quarter: [
    { name: "West", value: 0.48 },
    { name: "East", value: 0.36 },
    { name: "Central", value: 0.22 },
    { name: "South", value: 0.14 },
  ],
};

const KPIS = {
  all: [
    { label: "Revenue", value: "$4.2M" },
    { label: "Orders", value: "38.1K" },
    { label: "Avg. order", value: "$110" },
  ],
  quarter: [
    { label: "Revenue", value: "$1.2M", delta: "+8%" },
    { label: "Orders", value: "10.4K", delta: "+5%" },
    { label: "Avg. order", value: "$115", delta: "+3%" },
  ],
};

const ITEMS = [
  { name: "Daily sales ingest", type: "Pipeline", icon: "factory", updated: "2 hours ago" },
  { name: "SalesLakehouse", type: "Lakehouse", icon: "engineering", updated: "2 hours ago" },
  { name: "Sales model", type: "Semantic model", icon: "warehouse", updated: "Yesterday" },
  { name: "Sales overview", type: "Report", icon: "powerbi", updated: "Yesterday", demo: "item-report" },
];

const WORKLOADS = [
  { id: "bi", label: "BI & reports" },
  { id: "eng", label: "Data engineering" },
  { id: "both", label: "BI + engineering" },
] as const;

const CRUMB = { home: "Home", workspace: "Power BI", report: "Sales overview", capacity: "Capacity estimator" };

/* ---------- Shell ---------- */

export default function DemoSite({ site }: { site: SiteState }) {
  return (
    <div className="fab">
      <header className="fab-top">
        <span className="fab-top__waffle" aria-hidden>
          {Array.from({ length: 9 }).map((_, i) => (
            <i key={i} />
          ))}
        </span>
        <span className="fab-top__brand">{APP.fullName}</span>
        <span className="fab-top__crumb">{CRUMB[site.page]}</span>
        <span className="fab-top__icons" aria-hidden>
          <TopIcon d="M10 6.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Zm0-4 1.3 2.2 2.5-.6.6 2.5L16.6 8l-1.3 2 1.3 2-2.2 1.3-.6 2.5-2.5-.6L10 17.5l-1.3-2.3-2.5.6-.6-2.5L3.4 12l1.3-2-1.3-2 2.2-1.4.6-2.5 2.5.6L10 2.5Z" />
          <TopIcon d="M7.5 7.5a2.5 2.5 0 1 1 3.6 2.2c-.7.4-1.1.9-1.1 1.6v.7M10 14.5v.5" />
          <TopIcon d="M7 9.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Zm-4 6c0-2.2 1.8-4 4-4s4 1.8 4 4M13.5 8a2 2 0 1 0 0-4M14.5 11.5c1.5.4 2.5 1.8 2.5 3.5" />
        </span>
      </header>

      <div className="fab-demo">
        Demo with sample data from <b>{APP.preset}</b> · No sign-in required · Nothing you do here is saved
      </div>

      <div className="fab-body">
        <nav className="fab-rail">
          <RailItem id="nav-home" label="Home" active={site.page === "home"} icon="M3.5 9 10 3.5 16.5 9v7.5h-4.5V12h-4v4.5H3.5V9Z" />
          <RailItem
            id="nav-workspaces"
            label="Workspaces"
            active={site.page === "workspace" || site.page === "report"}
            icon="M3.5 4.5h5v5h-5zM11.5 4.5h5v5h-5zM3.5 12.5h5v4h-5zM11.5 12.5h5v4h-5z"
          />
          <RailItem
            id="nav-capacity"
            label="Capacity"
            active={site.page === "capacity"}
            icon="M3.5 15.5a6.5 6.5 0 1 1 13 0M10 15.5l3-5"
          />
          <span className="fab-rail__switch">
            <FabricMark />
            <span>{APP.fullName}</span>
          </span>
        </nav>

        <main className="fab-main" key={site.page}>
          {site.page === "home" && <Home />}
          {site.page === "workspace" && <Workspace />}
          {site.page === "report" && <Report site={site} />}
          {site.page === "capacity" && <Capacity site={site} />}
        </main>
      </div>
    </div>
  );
}

function TopIcon({ d }: { d: string }) {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  );
}

function RailItem({ id, label, active, icon }: { id: string; label: string; active: boolean; icon: string }) {
  return (
    <button data-demo={id} className={`fab-rail__item${active ? " is-active" : ""}`}>
      <svg width="22" height="22" viewBox="0 0 20 20" fill={active ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round">
        <path d={icon} />
      </svg>
      {label}
    </button>
  );
}

/* ---------- Product icons (simple stand-ins) ---------- */

function FabricMark({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
      <path d="M6 4h13l-2 5H8z" fill="#1fa58c" />
      <path d="M7 10h9l-2 5H6z" fill="#117865" />
      <path d="M5 16h6l-2 5H4z" fill="#0b5a4c" />
    </svg>
  );
}

function ProductIcon({ id, size = 64 }: { id: string; size?: number }) {
  const icons: Record<string, ReactNode> = {
    powerbi: (
      <>
        <rect x="18" y="26" width="12" height="30" rx="2" fill="#f2c94c" />
        <rect x="27" y="16" width="12" height="40" rx="2" fill="#e8a33d" />
        <rect x="36" y="8" width="12" height="48" rx="2" fill="#c97a1e" />
      </>
    ),
    realtime: (
      <>
        <path d="M38 6 16 36h14l-4 22 22-32H34z" fill="#3aa0e6" />
        <path d="M38 6 30 30h18z" fill="#1b6fc2" opacity="0.7" />
      </>
    ),
    factory: (
      <>
        <path d="M14 24h22l8 8-8 8H14z" fill="#2e9e5b" />
        <path d="M26 12h14a8 8 0 0 1 0 16H26z" fill="#7ccf8b" />
        <path d="M22 36h12v16H22z" fill="#1e6e3e" />
      </>
    ),
    engineering: (
      <>
        <path d="M44 14a20 20 0 1 0 6 26L36 32z" fill="#2f8fe0" />
        <path d="M36 32 50 40a20 20 0 0 1-12 10z" fill="#155fa8" />
      </>
    ),
    science: (
      <>
        <path d="M18 10h28L30 32z" fill="#2f8fe0" />
        <path d="M18 54h28L34 32z" fill="#155fa8" />
      </>
    ),
    warehouse: (
      <>
        <path d="M32 8 52 22v28H12V22z" fill="#2f8fe0" />
        <path d="M22 34h20v16H22z" fill="#9fd3f7" />
        <path d="M32 8 52 22H12z" fill="#155fa8" />
      </>
    ),
  };
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden>
      {icons[id]}
    </svg>
  );
}

/* ---------- Pages ---------- */

function Home() {
  return (
    <div className="fab-home">
      <h1 className="fab-home__title">{APP.fullName}</h1>
      <p className="fab-home__tagline">
        <span>All your data.</span>
        <span>In one location.</span>
        <span>Organize.</span>
        <span>Collaborate.</span>
        <span>Create.</span>
      </p>
      <h2 className="fab-home__section">Explore the experience</h2>
      <div className="fab-grid">
        {EXPERIENCES.map((x) => (
          <div key={x.id} className="fab-tile" data-demo={`card-${x.id}`}>
            <div className={`fab-tile__art fab-tile__art--${x.tone}`}>
              <ProductIcon id={x.id} />
            </div>
            <div className="fab-tile__body">
              <p className="fab-tile__name">{x.name}</p>
              <p className="fab-tile__text">{x.text}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Workspace() {
  return (
    <div className="fab-page">
      <h2 className="fab-h2">{APP.preset}</h2>
      <p className="fab-sub">Sample workspace · everything shares one copy of the data</p>
      <div className="fab-table">
        <div className="fab-table__row fab-table__row--head">
          <span>Name</span>
          <span>Type</span>
          <span>Updated</span>
        </div>
        {ITEMS.map((it) => (
          <div key={it.name} className="fab-table__row" data-demo={it.demo}>
            <span className="fab-table__name">
              <ProductIcon id={it.icon} size={22} />
              {it.name}
            </span>
            <span>{it.type}</span>
            <span>{it.updated}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Report({ site }: { site: SiteState }) {
  const regions = REGIONS[site.period];
  const max = Math.max(...regions.map((r) => r.value));
  return (
    <div className="fab-page">
      <div className="fab-row">
        <div>
          <h2 className="fab-h2">Sales overview</h2>
          <p className="fab-sub">Power BI report · source: SalesLakehouse</p>
        </div>
        <div className="fab-toggle">
          <button data-demo="period-all" className={site.period === "all" ? "is-on" : ""}>
            All time
          </button>
          <button data-demo="period-quarter" className={site.period === "quarter" ? "is-on" : ""}>
            Last quarter
          </button>
        </div>
      </div>
      <div className="fab-kpis">
        {KPIS[site.period].map((k) => (
          <div key={k.label} className="fab-kpi">
            <span>{k.label}</span>
            <b>{k.value}</b>
            {"delta" in k && <em>{k.delta}</em>}
          </div>
        ))}
      </div>
      <div className="fab-card">
        <p className="fab-card__title">Revenue by region ($M)</p>
        <div className="fab-bars">
          {regions.map((r) => (
            <div key={r.name} className="fab-bar">
              <span>{r.name}</span>
              <span className="fab-bar__track">
                <span className="fab-bar__fill" style={{ width: `${(r.value / max) * 100}%` }} />
              </span>
              <span className="fab-bar__value">{r.value.toFixed(2)}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Capacity({ site }: { site: SiteState }) {
  return (
    <div className="fab-page">
      <h2 className="fab-h2">Capacity estimator</h2>
      <p className="fab-sub">Tell us about your team to get a recommended capacity.</p>
      <div className="fab-form">
        <label className="fab-label">Team size</label>
        <div className="fab-input" data-demo="team-size">
          {site.teamSize || <span className="fab-input__ph">e.g. 25</span>}
        </div>
        <label className="fab-label">Main workloads</label>
        <div className="fab-chips">
          {WORKLOADS.map((w) => (
            <button key={w.id} data-demo={`workload-${w.id}`} className={site.workload === w.id ? "is-on" : ""}>
              {w.label}
            </button>
          ))}
        </div>
        <button className="fab-btn" data-demo="estimate">
          Estimate
        </button>
      </div>
      {site.estimated && (
        <div className="fab-card fab-result">
          <p className="fab-result__eyebrow">Recommended capacity</p>
          <p className="fab-result__value">F64</p>
          <p className="fab-sub">
            Fits {site.teamSize || "your"} people · {WORKLOADS.find((w) => w.id === site.workload)?.label}
          </p>
          <div className="fab-meter">
            <span style={{ width: "65%" }} />
          </div>
          <p className="fab-result__note">Expected usage 65% · about 35% headroom for growth</p>
        </div>
      )}
    </div>
  );
}
