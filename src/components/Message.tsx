import { AppIcon } from "./AppWidget";
import { APP, CANDIDATES, FIT, RECOMMENDATION } from "../data/script";
import { Check, Copy, Globe, More, Retry, Share, ThumbDown, ThumbUp } from "./Icons";
import "./Message.css";

export type AgentRun = { labels: string[]; done: number };

export type Msg =
  | { id: number; role: "user"; text: string }
  | {
      id: number;
      role: "assistant";
      phase: "thinking" | "working" | "answering" | "done";
      status: string;
      agent: AgentRun | null; // what the agent did in the browser (null = no browser)
      discovery: boolean; // show the tool comparison + demo suggestion
      summary: boolean; // show the "is it a fit?" decision card
      text: string;
      words: number; // how many words are visible so far
    };

type Props = {
  msg: Msg;
  onOpenBrowser: () => void;
  onTryDemo: () => void;
  demoStarted: boolean;
};

const initials = (name: string) =>
  name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2);

export default function Message({ msg, onOpenBrowser, onTryDemo, demoStarted }: Props) {
  if (msg.role === "user") {
    return (
      <div className="msg msg--user">
        <div className="bubble">{msg.text}</div>
      </div>
    );
  }

  const words = msg.text.split(" ");
  const visible = words.slice(0, msg.words).join(" ");
  const streaming = msg.phase === "answering" && msg.words < words.length;
  const agent = msg.agent;

  return (
    <div className="msg msg--assistant">
      {msg.phase === "thinking" && <p className="shimmer">{msg.status}</p>}

      {agent && msg.phase !== "thinking" && (
        <button className="agent-run" onClick={onOpenBrowser}>
          <span className="agent-run__head">
            <Globe size={16} />
            {agent.done < agent.labels.length ? (
              <span className="shimmer agent-run__title">Working in the {APP.name} demo</span>
            ) : (
              <span className="agent-run__title">
                Used the {APP.name} demo · {agent.labels.length} {agent.labels.length === 1 ? "step" : "steps"}
              </span>
            )}
            <span className="agent-run__open">View</span>
          </span>
          <span className="agent-run__steps">
            {agent.labels.map((l, i) =>
              i <= agent.done ? (
                <span key={i} className={`agent-run__step${i < agent.done ? " is-done" : ""}`}>
                  {i < agent.done ? <Check size={14} /> : <span className="spinner spinner--dark agent-run__spin" />}
                  {l}
                </span>
              ) : null,
            )}
          </span>
        </button>
      )}

      {msg.words > 0 && (
        <p className="msg__text">
          {visible}
          {streaming && <span className="cursor" />}
        </p>
      )}

      {msg.discovery && msg.phase === "done" && (
        <div className="discovery">
          <div className="cards">
            {CANDIDATES.map((c, i) => (
              <div
                key={c.name}
                className={`card${c.recommended ? " card--best" : ""}`}
                style={{ animationDelay: `${i * 80}ms` }}
              >
                <div className="card__head">
                  <span className={`card__logo card__logo--${i}`}>{initials(c.name)}</span>
                  {c.recommended && <span className="card__tag">Best fit</span>}
                </div>
                <p className="card__name">{c.name}</p>
                <p className="card__summary">{c.summary}</p>
                <p className="card__for">
                  <span>Best for</span>
                  {c.bestFor}
                </p>
              </div>
            ))}
          </div>

          <p className="msg__text discovery__rec">{RECOMMENDATION}</p>

          <div className="suggest">
            <AppIcon size={44} />
            <div className="suggest__body">
              <p className="suggest__title">
                Try {APP.name} <span className="suggest__badge">Sample data</span>
              </p>
              <p className="suggest__sub">Opens the demo in ChatGPT’s browser — no sign-up.</p>
            </div>
            <button className="suggest__btn" onClick={onTryDemo} disabled={demoStarted}>
              {demoStarted ? "Demo opened" : "Try live demo"}
            </button>
          </div>
        </div>
      )}

      {msg.summary && msg.phase === "done" && (
        <div className="fit">
          <div className="fit__head">
            <AppIcon size={36} />
            <p className="fit__title">{FIT.title}</p>
          </div>
          <ul className="fit__list">
            {FIT.reasons.map((r) => (
              <li key={r}>
                <Check size={16} />
                {r}
              </li>
            ))}
          </ul>
          <p className="fit__tradeoff">{FIT.tradeoff}</p>
          <div className="fit__actions">
            <a className="suggest__btn fit__link" href={FIT.trialUrl} target="_blank" rel="noopener noreferrer">
              {APP.trialCta}
            </a>
            <a className="fit__secondary fit__link" href={FIT.salesUrl} target="_blank" rel="noopener noreferrer">
              {FIT.secondaryCta}
            </a>
            <span className="fit__note">{FIT.carryOver}</span>
          </div>
        </div>
      )}

      {msg.phase === "done" && (
        <div className="msg__actions">
          <button className="icon-btn icon-btn--sm" aria-label="Copy"><Copy /></button>
          <button className="icon-btn icon-btn--sm" aria-label="Good response"><ThumbUp /></button>
          <button className="icon-btn icon-btn--sm" aria-label="Bad response"><ThumbDown /></button>
          <button className="icon-btn icon-btn--sm" aria-label="Share"><Share size={18} /></button>
          <button className="icon-btn icon-btn--sm" aria-label="Try again"><Retry /></button>
          <button className="icon-btn icon-btn--sm" aria-label="More"><More size={18} /></button>
        </div>
      )}
    </div>
  );
}
