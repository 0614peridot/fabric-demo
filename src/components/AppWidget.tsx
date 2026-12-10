import { APP, Args, TOOLS } from "../data/script";
import { Expand, Sparkle } from "./Icons";
import "./AppWidget.css";

export type ToolCall = { tool: string; args: Args };

/**
 * The app's UI shown inside ChatGPT. It receives the tool ChatGPT called
 * and the details (args) it pulled from the prompt.
 * TODO: replace the placeholder with the screens from the Figma file
 * (one screen per tool).
 */
export function AppContent({ call, fullscreen = false }: { call: ToolCall | null; fullscreen?: boolean }) {
  const title = call ? TOOLS[call.tool]?.title ?? call.tool : `${APP.name} app`;
  const a = call?.args ?? {};
  // Team details come from the chat; they set up the demo for this user.
  const setup = [a.team_size && `${a.team_size}-person team`, a.workload].filter(Boolean).join(" · ");
  const other = Object.entries(a).filter(([k]) => !["team_size", "workload", "sample"].includes(k));
  return (
    <div className={`app-placeholder${fullscreen ? " app-placeholder--full" : ""}`}>
      <div className="app-setup">
        <span className="app-setup__dot" />
        {setup ? (
          <span>
            Set up for: <b>{setup}</b>
          </span>
        ) : (
          <span>Live demo</span>
        )}
        <span className="app-setup__muted">Sample data{a.sample ? ` · ${a.sample}` : ""}</span>
      </div>
      <p className="app-placeholder__eyebrow">{APP.name} app screen</p>
      <p className="app-placeholder__title">{title}</p>
      {other.length > 0 && (
        <div className="app-placeholder__args">
          {other.map(([k, v]) => (
            <span key={k} className="app-placeholder__arg">
              {k.replace(/_/g, " ")}: <b>{String(v)}</b>
            </span>
          ))}
        </div>
      )}
      <p className="app-placeholder__sub">The Figma design will go here.</p>
    </div>
  );
}

export function AppLabel() {
  return (
    <div className="app-label">
      <AppIcon />
      {APP.name}
    </div>
  );
}

export function AppIcon({ size = 22 }: { size?: number }) {
  return (
    <span className="app-label__icon" style={{ width: size, height: size }}>
      {APP.icon ? <img src={APP.icon} alt="" width={size} height={size} /> : <Sparkle size={Math.round(size * 0.64)} />}
    </span>
  );
}

export default function AppWidget({ call, onExpand }: { call: ToolCall | null; onExpand: () => void }) {
  return (
    <div className="app-widget">
      <button className="icon-btn icon-btn--sm app-widget__expand" aria-label="Expand" onClick={onExpand}>
        <Expand />
      </button>
      <AppContent call={call} />
    </div>
  );
}
