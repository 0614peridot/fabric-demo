import { APP, Insight } from "../data/script";
import { Close } from "./Icons";
import "./InsightsPanel.css";

export type InsightGroup = { step: string; items: Insight[] };

/**
 * Presenter panel (Ctrl + .): what the Fabric team learns from this session.
 * Fills in step by step as the scenario plays.
 */
export default function InsightsPanel({ groups, onClose }: { groups: InsightGroup[]; onClose: () => void }) {
  return (
    <aside className="insights" aria-label="What Fabric learns">
      <div className="insights__head">
        <div>
          <p className="insights__eyebrow">For the {APP.name} team</p>
          <h2 className="insights__title">What we learn from this session</h2>
        </div>
        <button className="icon-btn icon-btn--sm" aria-label="Close" onClick={onClose}>
          <Close />
        </button>
      </div>

      {groups.length === 0 ? (
        <p className="insights__empty">Signals appear here as the scenario plays.</p>
      ) : (
        <ol className="insights__list">
          {groups.map((g, i) => (
            <li key={i} className="insights__group">
              <p className="insights__step">{g.step}</p>
              {g.items.map((it) => (
                <div key={it.label} className="insights__item">
                  <span>{it.label}</span>
                  <b>{it.value}</b>
                </div>
              ))}
            </li>
          ))}
        </ol>
      )}

      <p className="insights__foot">
        Anonymous until the user starts a trial. Demo uses preset data only — the user never uploads their own.
      </p>
    </aside>
  );
}
