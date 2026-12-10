import { useEffect, useRef, useState } from "react";
import { APP, Action, INITIAL_SITE, SiteState } from "../data/script";
import DemoSite from "./DemoSite";
import { Close, Globe } from "./Icons";
import "./AgentBrowser.css";

export type Job = { id: number; actions: Action[] };

const sleep = (ms: number) => new Promise((r) => window.setTimeout(r, ms));

/**
 * ChatGPT's built-in browser (agent mode) showing Fabric's demo site.
 * Runs a job: moves the agent cursor to each target, clicks or types,
 * and reports progress back to the chat.
 */
export default function AgentBrowser({
  job,
  onProgress,
  onDone,
  onClose,
}: {
  job: Job | null;
  onProgress: (id: number, done: number) => void;
  onDone: (id: number) => void;
  onClose: () => void;
}) {
  const [site, setSite] = useState<SiteState>(INITIAL_SITE);
  const [cursor, setCursor] = useState({ x: 0.5, y: 0.75, px: false, visible: false });
  const [clicking, setClicking] = useState(false);
  const [current, setCurrent] = useState<string | null>(null);
  const viewRef = useRef<HTMLDivElement>(null);
  const alive = useRef(true);

  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
    };
  }, []);

  const moveTo = async (target: string) => {
    const view = viewRef.current;
    const el = view?.querySelector<HTMLElement>(`[data-demo="${target}"]`);
    if (!view || !el) return;
    // Bring off-screen targets into view first (e.g. a button lower in a side panel).
    const vr = view.getBoundingClientRect();
    const er = el.getBoundingClientRect();
    if (er.top < vr.top || er.bottom > vr.bottom) {
      el.scrollIntoView({ block: "center", behavior: "smooth" });
      await sleep(450);
    }
    const v = view.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    setCursor({ x: r.left - v.left + Math.min(r.width / 2, 60), y: r.top - v.top + r.height / 2, px: true, visible: true });
    await sleep(750);
  };

  const click = async () => {
    setClicking(true);
    await sleep(220);
    setClicking(false);
  };

  const ranFor = useRef<number | null>(null);
  useEffect(() => {
    if (!job || ranFor.current === job.id) return; // run each job once
    ranFor.current = job.id;
    (async () => {
      for (let i = 0; i < job.actions.length; i++) {
        if (!alive.current) return;
        const a = job.actions[i];
        setCurrent(a.label);
        if (a.do === "open") {
          setSite({ ...INITIAL_SITE, loading: true });
          await sleep(1100);
          setSite((s) => ({ ...s, loading: false }));
          await sleep(500);
        } else if (a.do === "click") {
          await moveTo(a.target);
          await click();
          if (a.set) setSite((s) => ({ ...s, ...a.set }));
          await sleep(650);
        } else if (a.do === "type") {
          await moveTo(a.target);
          await click();
          for (const ch of a.text) {
            setSite((s) => ({ ...s, [a.field]: s[a.field] + ch }));
            await sleep(160);
          }
          await sleep(400);
        } else if (a.do === "wait") {
          setSite((s) => ({ ...s, busyText: a.busyText ?? null }));
          await sleep(a.ms);
          setSite((s) => ({ ...s, ...a.set, busyText: null }));
          await sleep(500);
        }
        if (!alive.current) return;
        onProgress(job.id, i + 1);
      }
      setCurrent(null);
      onDone(job.id);
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [job?.id]);

  const working = current !== null;
  const style = cursor.px
    ? { left: cursor.x, top: cursor.y }
    : { left: `${cursor.x * 100}%`, top: `${cursor.y * 100}%` };

  return (
    <aside className="browser" aria-label="ChatGPT browser">
      <div className="browser__bar">
        <span className="browser__agent">
          <span className={`browser__pulse${working ? " is-on" : ""}`} />
          Agent
        </span>
        <span className="browser__url">
          <Globe size={14} />
          {APP.demoUrl}
        </span>
        <button className="icon-btn icon-btn--sm" aria-label="Close" onClick={onClose}>
          <Close />
        </button>
      </div>

      <div className="browser__view" ref={viewRef}>
        {site.loading ? (
          <div className="browser__loading">
            <span className="browser__progress" />
          </div>
        ) : (
          <DemoSite site={site} />
        )}
        {cursor.visible && (
          <span className={`agent-cursor${clicking ? " is-clicking" : ""}`} style={style} aria-hidden>
            <svg width="22" height="22" viewBox="0 0 22 22">
              <path d="M3 2l15 7.5-6.5 1.8L8.7 18 3 2z" fill="#0d0d0d" stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" />
            </svg>
            <span className="agent-cursor__ring" />
          </span>
        )}
      </div>

      <div className={`browser__status${working ? " is-working" : ""}`}>
        {working ? (
          <>
            <span className="spinner spinner--dark" />
            <span className="browser__status-text">{current}</span>
          </>
        ) : (
          <span className="browser__status-text browser__status-text--idle">
            Demo with preset data · nothing you do here is saved
          </span>
        )}
        <button className="browser__takeover">Take over</button>
      </div>
    </aside>
  );
}
