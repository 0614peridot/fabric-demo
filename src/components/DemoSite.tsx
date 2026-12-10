import { APP, SiteState } from "../data/script";
import powerbi from "../assets/fabric/powerbi.png";
import realtime from "../assets/fabric/realtime.png";
import factory from "../assets/fabric/factory.png";
import engineering from "../assets/fabric/engineering.png";
import science from "../assets/fabric/science.png";
import warehouse from "../assets/fabric/warehouse.png";
import railHome from "../assets/fabric/ui/rail-home.png";
import railHomeActive from "../assets/fabric/ui/rail-home-active.png";
import railWorkspaces from "../assets/fabric/ui/rail-workspaces.png";
import railCopilot from "../assets/fabric/ui/rail-copilot.png";
import railOnelake from "../assets/fabric/ui/rail-onelake.png";
import railMonitor from "../assets/fabric/ui/rail-monitor.png";
import railRealtime from "../assets/fabric/ui/rail-realtime.png";
import railWorkloads from "../assets/fabric/ui/rail-workloads.png";
import railMyWs from "../assets/fabric/ui/rail-myworkspace.png";
import railWsCurrent from "../assets/fabric/ui/rail-ws-current.png";
import railFabric from "../assets/fabric/ui/rail-fabric.png";
import flowNew from "../assets/fabric/ui/flow-new.png";
import flowGeneral from "../assets/fabric/ui/flow-general.png";
import flowBasic from "../assets/fabric/ui/flow-basic.png";
import flowSql from "../assets/fabric/ui/flow-sql.png";
import flowMedallion from "../assets/fabric/ui/flow-medallion.png";
import flowEvent from "../assets/fabric/ui/flow-event.png";
import flowLambda from "../assets/fabric/ui/flow-lambda.png";
import flowSensitive from "../assets/fabric/ui/flow-sensitive.png";
import flowMl from "../assets/fabric/ui/flow-ml.png";
import learn1 from "../assets/fabric/ui/learn-1.png";
import learn2 from "../assets/fabric/ui/learn-2.png";
import learn3 from "../assets/fabric/ui/learn-3.png";
import learn4 from "../assets/fabric/ui/learn-4.png";
import wsIcon from "../assets/fabric/ui/ws-icon.png";
import emptyItems from "../assets/fabric/ui/empty-items.png";
import "./DemoSite.css";

/**
 * Fabric's demo (preset sample files, no sign-up), as it appears inside
 * ChatGPT's browser. Elements the agent clicks have a data-demo name.
 * Home, the "Create a workspace" panel and the empty workspace follow real
 * Fabric screenshots; the Dataflow Gen2 screens are approximations for now.
 */

/* ---------- Data ---------- */

const ART: Record<string, string> = { powerbi, realtime, factory, engineering, science, warehouse };

const FLOWS = [
  { img: flowNew, label: "New workspace", demo: "new-workspace" },
  { img: flowGeneral, label: "General" },
  { img: flowBasic, label: "Basic data analytics" },
  { img: flowSql, label: "Data analytics using a SQL ..." },
  { img: flowMedallion, label: "Medallion" },
  { img: flowEvent, label: "Event analytics" },
  { img: flowLambda, label: "Lambda" },
  { img: flowSensitive, label: "Sensitive data insights" },
  { img: flowMl, label: "Basic machine learning models" },
];

const LEARN = [
  { img: learn1, title: "Free Fabric Hands-On Workshop", text: "Learn how to analyze data, build reports, using Fabric" },
  { img: learn2, title: "Ingest data into Fabric", text: "Complete an end-to-end tutorial for Data Factory" },
  { img: learn3, title: "Build a lakehouse", text: "Complete an end-to-end tutorial for Lakehouse" },
  { img: learn4, title: "Build a warehouse", text: "Complete an end-to-end tutorial in Data Warehouse" },
];

const NEW_ITEMS = [
  { group: "Get data", name: "Data pipeline", icon: "factory" },
  { group: "Get data", name: "Dataflow Gen2", icon: "factory", demo: "item-dataflow" },
  { group: "Get data", name: "Copy job", icon: "factory" },
  { group: "Store data", name: "Lakehouse", icon: "engineering" },
  { group: "Store data", name: "Warehouse", icon: "warehouse" },
  { group: "Prepare data", name: "Notebook", icon: "engineering" },
  { group: "Visualize data", name: "Report", icon: "powerbi" },
  { group: "Track data", name: "Eventstream", icon: "realtime" },
];

const SOURCES = [
  { name: "Folder", sub: "Sample: store-sales · 50 CSV files", demo: "source-folder" },
  { name: "Text/CSV", sub: "Single file" },
  { name: "Excel workbook", sub: "Single file" },
  { name: "SharePoint folder", sub: "Online" },
  { name: "SQL Server database", sub: "Database" },
  { name: "Lakehouse", sub: "Fabric" },
];

const DESTINATIONS = [
  { name: "Lakehouse", sub: "StoreSalesLakehouse", demo: "dest-lakehouse" },
  { name: "Warehouse", sub: "Fabric" },
  { name: "Azure SQL database", sub: "Azure" },
  { name: "KQL database", sub: "Real-Time" },
];

const FILES = Array.from({ length: 8 }, (_, i) => `store_${String(i + 1).padStart(3, "0")}.csv`);

const ROWS = [
  ["store_001.csv", "Seattle", "03/01/2025", "Coffee beans", 42, 504.0],
  ["store_001.csv", "Seattle", "03/01/2025", "Cold brew", 18, 81.0],
  ["store_002.csv", "Portland", "03/01/2025", "Coffee beans", 35, 420.0],
  ["store_002.csv", "Portland", "03/02/2025", "Mugs", 9, 117.0],
  ["store_003.csv", "Denver", "03/02/2025", "Tea", 27, 189.0],
  ["store_003.csv", "Denver", "03/02/2025", "Tea", 27, 189.0],
  ["store_004.csv", "Austin", "03/03/2025", "Cold brew", 51, 229.5],
  ["store_005.csv", "Chicago", "03/03/2025", "Coffee beans", 64, 768.0],
  ["store_006.csv", "Boston", "03/04/2025", "Pastries", 88, 264.0],
] as const;

const isoDate = (d: string) => {
  const [m, day, y] = d.split("/");
  return `${y}-${m}-${day}`;
};

/* ---------- Shell ---------- */

export default function DemoSite({ site }: { site: SiteState }) {
  const inWorkspace = site.page !== "home";
  const rail = [
    { img: site.page === "home" ? railHomeActive : railHome, label: "Home", active: site.page === "home" },
    { img: railWorkspaces, label: "Workspaces" },
    { img: railCopilot, label: "Copilot" },
    { img: railOnelake, label: "OneLake catalog" },
    { img: railMonitor, label: "Monitor" },
    { img: railRealtime, label: "Real-Time" },
    { img: railWorkloads, label: "Workloads" },
    ...(inWorkspace ? [{ img: railWsCurrent, label: site.wsName || "Workspace", active: true }] : []),
    { img: railMyWs, label: "My workspace" },
  ];

  return (
    <div className="fab">
      <header className="fab-top">
        <span className="fab-top__waffle" aria-hidden>
          {Array.from({ length: 9 }).map((_, i) => (
            <i key={i} />
          ))}
        </span>
        <span className="fab-top__brand">Fabric</span>
        <span className="fab-top__search">
          <SearchIcon />
          Search
        </span>
        <span className="fab-top__demo">
          Demo mode
          <br />
          Sample data · no sign-in
        </span>
        <span className="fab-top__icons" aria-hidden>
          <TopIcon d="M4 4h12v12H4zM8 4v12" />
          <TopIcon d="M6 13V9a4 4 0 1 1 8 0v4l1.5 2h-11L6 13ZM8.5 17a1.5 1.5 0 0 0 3 0" />
          <TopIcon d="M10 7a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm0-4.5 1.2 2 2.3-.5.5 2.3 2 1.2-1.2 2 1.2 2-2 1.2-.5 2.3-2.3-.5-1.2 2-1.2-2-2.3.5-.5-2.3-2-1.2 1.2-2-1.2-2 2-1.2.5-2.3 2.3.5L10 2.5Z" />
          <TopIcon d="M10 3v10M6 9l4 4 4-4M4 16h12" />
          <TopIcon d="M7.5 7.5a2.5 2.5 0 1 1 3.6 2.2c-.7.4-1.1.9-1.1 1.6v.7M10 14.5v.5" />
          <span className="fab-top__avatar" />
        </span>
      </header>

      <div className="fab-body">
        <nav className="fab-rail">
          {rail.map((r) => (
            <span key={r.label} className={`fab-rail__item${r.active ? " is-active" : ""}`}>
              <img src={r.img} alt="" width={28} height={28} />
              {r.label}
            </span>
          ))}
          <span className="fab-rail__more">···</span>
          <span className="fab-rail__fabric">
            <img src={railFabric} alt="" width={28} height={28} />
            Fabric
          </span>
        </nav>

        <main className="fab-main" key={site.page}>
          {site.page === "home" && <Home />}
          {site.page === "workspace" && <Workspace site={site} />}
          {site.page === "dataflow" && <Dataflow site={site} />}
        </main>

        {site.panel === "create" && <CreateWorkspace site={site} />}
        {site.panel === "newitem" && <NewItem site={site} />}
        {site.panel === "getdata" && <GetData />}
        {site.panel === "destination" && <Destination />}

        {site.busyText && (
          <div className="fab-busy">
            <span className="fab-spinner" />
            {site.busyText}
          </div>
        )}
        {site.published && (
          <div className="fab-toast">
            <b>Dataflow published</b>
            store_sales → StoreSalesLakehouse · 1,231,904 rows
          </div>
        )}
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

function SearchIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <circle cx="9" cy="9" r="5.5" />
      <path d="m13.5 13.5 3.5 3.5" />
    </svg>
  );
}

/** Small product icon: zooms into the center of the card artwork. */
function ProductIcon({ id, size = 22 }: { id: string; size?: number }) {
  const k = size / 22;
  return (
    <span
      className="fab-icon"
      style={{ width: size, height: size, backgroundImage: `url(${ART[id]})`, backgroundSize: `${120 * k}px ${46 * k}px` }}
      aria-hidden
    />
  );
}

/* ---------- Home ---------- */

function Home() {
  return (
    <div className="fab-home">
      <h1 className="fab-home__title">Welcome to Fabric</h1>
      <p className="fab-home__lead">
        Create a workspace with predesigned task flow. Task flows keep your items organized.{" "}
        <span className="fab-link">Learn more ↗</span>
      </p>
      <div className="fab-flows">
        {FLOWS.map((f) => (
          <div key={f.label} className="fab-flow" data-demo={f.demo}>
            <img src={f.img} alt="" width={40} height={37} />
            <span>{f.label}</span>
          </div>
        ))}
      </div>

      <h2 className="fab-home__h2">Learn more about Fabric</h2>
      <div className="fab-learn">
        {LEARN.map((l) => (
          <div key={l.title} className="fab-learn__card">
            <p className="fab-learn__title">{l.title}</p>
            <p className="fab-learn__text">{l.text}</p>
            <img src={l.img} alt="" />
          </div>
        ))}
      </div>

      <h2 className="fab-home__h2 fab-home__h2--rule">Quick access</h2>
      <div className="fab-pills">
        <span className="is-on">Recent workspaces</span>
        <span>Recent items</span>
        <span>Favorites</span>
      </div>
      <div className="fab-list">
        <div className="fab-list__row fab-list__row--head">
          <span>Name</span>
          <span>Opened</span>
        </div>
        <div className="fab-list__row">
          <span className="fab-list__name">
            <img src={wsIcon} alt="" width={24} height={24} />
            Demo samples
          </span>
          <span>Just now</span>
        </div>
      </div>
    </div>
  );
}

/* ---------- Create a workspace (side panel) ---------- */

function CreateWorkspace({ site }: { site: SiteState }) {
  return (
    <div className="fab-scrim">
      <aside className="fab-panel">
        <div className="fab-panel__head">
          <h2>Create a workspace</h2>
          <span className="fab-x">✕</span>
        </div>
        <div className="fab-panel__body">
          <label className="fab-field-label">
            Name <i>*</i>
          </label>
          <div className={`fab-input${site.wsName ? " is-filled" : ""}`} data-demo="ws-name">
            {site.wsName || <span className="fab-input__ph">Name this workspace</span>}
          </div>

          <label className="fab-field-label">Description</label>
          <div className="fab-input fab-input--area">
            <span className="fab-input__ph">Describe this workspace</span>
          </div>

          <label className="fab-field-label">Domain ⓘ</label>
          <div className="fab-input fab-input--select">
            <span className="fab-input__ph fab-input__ph--dark">Assign to a domain (optional)</span>⌄
          </div>
          <p className="fab-link fab-panel__link">Learn more about workspace settings ↗</p>

          <label className="fab-field-label">Workspace image</label>
          <div className="fab-wsimg">
            <span className="fab-wsimg__circle" />
            <span className="fab-wsimg__actions">
              <span>↑ Upload</span>
              <span className="is-muted">↺ Reset</span>
            </span>
          </div>

          <p className="fab-panel__section">Advanced ⌃</p>
          <label className="fab-field-label">
            Contact list <i>*</i> ⓘ
          </label>
          <div className="fab-input">
            <span className="fab-chip-person">Demo user (Owner) ✕</span>
          </div>

          <label className="fab-field-label">Workspace type ⓘ</label>
          <p className="fab-panel__note">What a user can do in a workspace depends on their license and the workspace type.</p>

          <p className="fab-panel__group">Power BI only workspace types</p>
          <Radio on={site.wsType === "pro"} title="Power BI Pro" text="For collaborating on reports and dashboards." />
          <Radio title="Power BI Premium Per-User (PPU)" text="Pro features plus more refreshes and larger models." />
          <p className="fab-panel__group">Fabric and Power BI workspace types</p>
          <Radio disabled title="Fabric" text="All Fabric capabilities, including Power BI." />
          <Radio
            demo="ws-trial"
            on={site.wsType === "trial"}
            title="Fabric Trial"
            text="Try Fabric capabilities for free before deciding to purchase."
          />
        </div>
        <div className="fab-panel__foot">
          <button className="fab-btn" data-demo="ws-apply">
            Apply
          </button>
          <button className="fab-btn fab-btn--ghost">Cancel</button>
        </div>
      </aside>
    </div>
  );
}

function Radio({ title, text, on, disabled, demo }: { title: string; text: string; on?: boolean; disabled?: boolean; demo?: string }) {
  return (
    <div className={`fab-radio${disabled ? " is-disabled" : ""}`} data-demo={demo}>
      <span className={`fab-radio__dot${on ? " is-on" : ""}`} />
      <span>
        <b>{title}</b>
        <span>{text}</span>
      </span>
    </div>
  );
}

/* ---------- Workspace ---------- */

function Workspace({ site }: { site: SiteState }) {
  return (
    <div className="fab-ws">
      <div className="fab-ws__head">
        <img src={wsIcon} alt="" width={32} height={32} />
        <h1>{site.wsName || "Workspace"}</h1>
        <span className="fab-ws__right">
          <span>▦ Create app</span>
          <span>⚇ Manage access</span>
          <span>⚙ Workspace settings</span>
        </span>
      </div>
      <div className="fab-ws__bar">
        <button className="fab-tool fab-tool--boxed" data-demo="new-item">
          ＋ New item
        </button>
        <span className="fab-tool">New folder</span>
        <span className="fab-tool">→| Import ⌄</span>
        <span className="fab-tool">Migrate</span>
        <span className="fab-ws__filter">Filter by keyword</span>
      </div>
      <div className="fab-ws__empty">
        <img src={emptyItems} alt="" width={110} height={100} />
        <h2>Choose from predesigned task flows or add a task to build one</h2>
        <p>Select from one of Microsoft’s predesigned task flows or add a task to start building one yourself.</p>
        <div className="fab-ws__actions">
          <button className="fab-btn">Select a predesigned task flow</button>
          <span className="fab-tool">⊞ Add a task ⌄</span>
        </div>
        <span className="fab-tool">→| Import a task flow</span>
      </div>
      <div className="fab-ws__split">═</div>
      <div className="fab-ws__nothing">
        <span className="fab-ws__circle" />
        <h3>There’s nothing here yet</h3>
        <p>Add something new, or upload something to see them here.</p>
      </div>
    </div>
  );
}

/* ---------- New item (side panel, approximation) ---------- */

function NewItem({ site }: { site: SiteState }) {
  const q = site.search.toLowerCase();
  const items = NEW_ITEMS.filter((i) => !q || i.name.toLowerCase().includes(q));
  const groups = [...new Set(items.map((i) => i.group))];
  return (
    <div className="fab-scrim">
      <aside className="fab-panel fab-panel--wide">
        <div className="fab-panel__head">
          <h2>New item</h2>
          <span className="fab-x">✕</span>
        </div>
        <div className="fab-panel__body">
          <div className="fab-input fab-input--search" data-demo="item-search">
            <SearchIcon />
            {site.search || <span className="fab-input__ph">Search items</span>}
          </div>
          {groups.map((g) => (
            <div key={g}>
              <p className="fab-panel__group">{g}</p>
              <div className="fab-items">
                {items
                  .filter((i) => i.group === g)
                  .map((i) => (
                    <div key={i.name} className="fab-item" data-demo={i.demo}>
                      <ProductIcon id={i.icon} size={32} />
                      <b>{i.name}</b>
                    </div>
                  ))}
              </div>
            </div>
          ))}
        </div>
      </aside>
    </div>
  );
}

/* ---------- Dataflow Gen2 editor (approximation) ---------- */

function Dataflow({ site }: { site: SiteState }) {
  const steps = [
    site.dfSource && "Source",
    site.dfCombined && "Combine files",
    site.dfCombined && "Changed column type",
    site.dfDateFixed && "Changed type: Date",
    site.dfDeduped && "Removed duplicates",
  ].filter(Boolean) as string[];
  const rows = site.dfDeduped ? ROWS.filter((_, i) => i !== 5) : ROWS;
  const count = site.dfDeduped ? "1,231,904" : "1,248,320";

  return (
    <div className="pq">
      <div className="pq-title">
        <ProductIcon id="factory" size={20} />
        <b>Dataflow 1</b>
        <span className="pq-title__ws">{site.wsName}</span>
      </div>
      <div className="pq-tabs">
        <span className="is-on">Home</span>
        <span>Transform</span>
        <span>Add column</span>
        <span>View</span>
      </div>
      <div className="pq-ribbon">
        <button className="pq-btn pq-btn--big" data-demo="get-data">
          <ProductIcon id="engineering" size={22} />
          Get data ⌄
        </button>
        <span className="pq-sep" />
        <button className="pq-btn">Manage parameters</button>
        <button className="pq-btn">Refresh</button>
        <span className="pq-sep" />
        <button className="pq-btn" disabled={!site.dfCombined}>
          Remove rows
        </button>
        <button className="pq-btn" data-demo="remove-dupes" disabled={!site.dfCombined}>
          Remove duplicates
        </button>
        <span className="pq-sep" />
        <button className="pq-btn pq-btn--big" data-demo="add-destination" disabled={!site.dfCombined}>
          <ProductIcon id="engineering" size={22} />
          Add data destination ⌄
        </button>
      </div>

      <div className="pq-body">
        <aside className="pq-queries">
          <p>Queries [{site.dfSource ? 1 : 0}]</p>
          {site.dfSource && <span className="pq-query is-on">▦ store_sales</span>}
        </aside>

        <section className="pq-grid-wrap">
          {!site.dfSource && (
            <div className="pq-empty">
              <h3>Get data to get started</h3>
              <p>Choose a data source to start shaping your data.</p>
              <div className="pq-empty__opts">
                <span>Import from a Text/CSV file</span>
                <span>Import from a SQL Server</span>
                <span>Get data from another source →</span>
              </div>
            </div>
          )}

          {site.dfSource && !site.dfCombined && (
            <table className="pq-grid">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Extension</th>
                  <th>Date modified</th>
                </tr>
              </thead>
              <tbody>
                {FILES.map((f, i) => (
                  <tr key={f}>
                    <td>{f}</td>
                    <td>.csv</td>
                    <td>03/{String(i + 1).padStart(2, "0")}/2025</td>
                  </tr>
                ))}
                <tr>
                  <td colSpan={3} className="pq-more">
                    … 42 more files
                  </td>
                </tr>
              </tbody>
            </table>
          )}

          {site.dfCombined && (
            <table className="pq-grid">
              <thead>
                <tr>
                  <th>
                    <i>ABC</i>Source file
                  </th>
                  <th>
                    <i>ABC</i>Store
                  </th>
                  <th data-demo="col-date" className={site.dfDateFixed ? "is-fixed" : ""}>
                    <i>{site.dfDateFixed ? "📅" : "ABC"}</i>Date
                  </th>
                  <th>
                    <i>ABC</i>Product
                  </th>
                  <th>
                    <i>123</i>Units
                  </th>
                  <th>
                    <i>$</i>Revenue
                  </th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r, i) => (
                  <tr key={i}>
                    <td>{r[0]}</td>
                    <td>{r[1]}</td>
                    <td>{site.dfDateFixed ? isoDate(r[2]) : r[2]}</td>
                    <td>{r[3]}</td>
                    <td className="num">{r[4]}</td>
                    <td className="num">{r[5].toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          {site.dfCombined && (
            <p className="pq-status">
              6 columns, {count} rows · from 50 files
            </p>
          )}
        </section>

        <aside className="pq-settings">
          <p className="pq-settings__h">Query settings</p>
          <p className="pq-settings__label">Name</p>
          <div className="pq-settings__name">{site.dfSource ? "store_sales" : "—"}</div>
          <p className="pq-settings__label">Applied steps</p>
          <ol className="pq-steps">
            {steps.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
          <p className="pq-settings__label">Data destination</p>
          <div className="pq-settings__dest">{site.dfDestination ? "Lakehouse · StoreSalesLakehouse" : "None"}</div>
        </aside>
      </div>

      <div className="pq-foot">
        <button className="fab-btn" data-demo="publish" disabled={!site.dfDestination}>
          Publish
        </button>
      </div>
    </div>
  );
}

function GetData() {
  return (
    <div className="fab-scrim fab-scrim--center">
      <div className="fab-dialog">
        <h2>Choose data source</h2>
        <div className="fab-input fab-input--search">
          <SearchIcon />
          <span className="fab-input__ph">Search</span>
        </div>
        <div className="fab-sources">
          {SOURCES.map((s) => (
            <div key={s.name} className="fab-source" data-demo={s.demo}>
              <b>{s.name}</b>
              <span>{s.sub}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Destination() {
  return (
    <div className="fab-scrim fab-scrim--center">
      <div className="fab-dialog fab-dialog--small">
        <h2>Add data destination</h2>
        <div className="fab-sources fab-sources--list">
          {DESTINATIONS.map((s) => (
            <div key={s.name} className="fab-source" data-demo={s.demo}>
              <b>{s.name}</b>
              <span>{s.sub}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
