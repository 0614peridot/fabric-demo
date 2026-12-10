import { APP, SiteState } from "../data/script";
import "./DemoSite.css";

/**
 * Fabric's demo website (preset data, no sign-up), as it appears inside
 * ChatGPT's browser. Elements the agent clicks have a data-demo name.
 * TODO: replace with the screens from the Figma file.
 */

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
  { name: "Daily sales ingest", type: "Pipeline", icon: "⇄", updated: "2 hours ago" },
  { name: "SalesLakehouse", type: "Lakehouse", icon: "◇", updated: "2 hours ago" },
  { name: "Sales model", type: "Semantic model", icon: "◎", updated: "Yesterday" },
  { name: "Sales overview", type: "Report", icon: "▥", updated: "Yesterday", demo: "item-report" },
];

const WORKLOADS = [
  { id: "bi", label: "BI & reports" },
  { id: "eng", label: "Data engineering" },
  { id: "both", label: "BI + engineering" },
] as const;

export default function DemoSite({ site }: { site: SiteState }) {
  return (
    <div className="site">
      <header className="site__top">
        <span className="site__logo" aria-hidden />
        <span className="site__brand">{APP.fullName}</span>
        <span className="site__pill">Demo · Sample data: {APP.preset}</span>
        <span className="site__right">No sign-in required</span>
      </header>

      {site.page === "landing" ? <Landing /> : <Workspace site={site} />}
    </div>
  );
}

function Landing() {
  return (
    <div className="site-landing">
      <p className="site-landing__eyebrow">Interactive demo</p>
      <h1 className="site-landing__title">Explore Microsoft Fabric with sample data</h1>
      <p className="site-landing__text">
        See how a retail company runs analytics in one place — pipelines, a lakehouse and Power BI reports. No
        sign-up needed.
      </p>
      <button className="site-btn site-btn--primary" data-demo="start">
        Explore with sample data
      </button>
      <p className="site-landing__meta">Preset: {APP.preset} · 2.4M sales records</p>
    </div>
  );
}

function Workspace({ site }: { site: SiteState }) {
  const nav = [
    { id: "nav-home", label: "Workspace", active: site.page === "workspace" },
    { id: "nav-reports", label: "Reports", active: site.page === "report" },
    { id: "nav-capacity", label: "Capacity", active: site.page === "capacity" },
  ];
  return (
    <div className="site-app">
      <nav className="site-nav">
        <p className="site-nav__ws">{APP.preset}</p>
        {nav.map((n) => (
          <button key={n.id} data-demo={n.id} className={`site-nav__item${n.active ? " is-active" : ""}`}>
            {n.label}
          </button>
        ))}
      </nav>
      <main className="site-main" key={site.page}>
        {site.page === "workspace" && <WorkspaceHome />}
        {site.page === "report" && <Report site={site} />}
        {site.page === "capacity" && <Capacity site={site} />}
      </main>
    </div>
  );
}

function WorkspaceHome() {
  return (
    <>
      <h2 className="site-h2">{APP.preset}</h2>
      <p className="site-sub">Sample workspace · everything shares one copy of the data</p>
      <div className="site-table">
        <div className="site-table__row site-table__row--head">
          <span>Name</span>
          <span>Type</span>
          <span>Updated</span>
        </div>
        {ITEMS.map((it) => (
          <div key={it.name} className="site-table__row" data-demo={it.demo}>
            <span className="site-table__name">
              <i>{it.icon}</i>
              {it.name}
            </span>
            <span>{it.type}</span>
            <span>{it.updated}</span>
          </div>
        ))}
      </div>
    </>
  );
}

function Report({ site }: { site: SiteState }) {
  const regions = REGIONS[site.period];
  const max = Math.max(...regions.map((r) => r.value));
  return (
    <>
      <div className="site-row">
        <div>
          <h2 className="site-h2">Sales overview</h2>
          <p className="site-sub">Power BI report · source: SalesLakehouse</p>
        </div>
        <div className="site-toggle">
          <button data-demo="period-all" className={site.period === "all" ? "is-on" : ""}>
            All time
          </button>
          <button data-demo="period-quarter" className={site.period === "quarter" ? "is-on" : ""}>
            Last quarter
          </button>
        </div>
      </div>
      <div className="site-kpis">
        {KPIS[site.period].map((k) => (
          <div key={k.label} className="site-kpi">
            <span>{k.label}</span>
            <b>{k.value}</b>
            {"delta" in k && <em>{k.delta}</em>}
          </div>
        ))}
      </div>
      <div className="site-card">
        <p className="site-card__title">Revenue by region ($M)</p>
        <div className="site-bars">
          {regions.map((r) => (
            <div key={r.name} className="site-bar">
              <span className="site-bar__label">{r.name}</span>
              <span className="site-bar__track">
                <span className="site-bar__fill" style={{ width: `${(r.value / max) * 100}%` }} />
              </span>
              <span className="site-bar__value">{r.value.toFixed(2)}</span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

function Capacity({ site }: { site: SiteState }) {
  return (
    <>
      <h2 className="site-h2">Capacity estimator</h2>
      <p className="site-sub">Tell us about your team to get a recommended capacity.</p>
      <div className="site-form">
        <label className="site-label">Team size</label>
        <div className="site-input" data-demo="team-size">
          {site.teamSize || <span className="site-input__ph">e.g. 25</span>}
        </div>
        <label className="site-label">Main workloads</label>
        <div className="site-chips">
          {WORKLOADS.map((w) => (
            <button key={w.id} data-demo={`workload-${w.id}`} className={site.workload === w.id ? "is-on" : ""}>
              {w.label}
            </button>
          ))}
        </div>
        <button className="site-btn site-btn--primary" data-demo="estimate">
          Estimate
        </button>
      </div>
      {site.estimated && (
        <div className="site-card site-result">
          <p className="site-result__eyebrow">Recommended capacity</p>
          <p className="site-result__value">F64</p>
          <p className="site-sub">
            Fits {site.teamSize || "your"} people · {WORKLOADS.find((w) => w.id === site.workload)?.label}
          </p>
          <div className="site-meter">
            <span style={{ width: "65%" }} />
          </div>
          <p className="site-result__note">Expected usage 65% · about 35% headroom for growth</p>
        </div>
      )}
    </>
  );
}
