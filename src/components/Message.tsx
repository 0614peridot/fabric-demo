import { AppIcon, ToolCall } from "./AppWidget";
import { APP, Args, CANDIDATES, FIT, RECOMMENDATION, TOOLS, fill } from "../data/script";
import { Check, Copy, More, Retry, Share, ThumbDown, ThumbUp } from "./Icons";
import "./Message.css";

export type Msg =
  | { id: number; role: "user"; text: string }
  | {
      id: number;
      role: "assistant";
      phase: "connect" | "thinking" | "answering" | "done";
      status: string;
      call: ToolCall | null; // which app feature ChatGPT called (null = no app)
      discovery: boolean; // show the tool comparison + live demo suggestion
      summary: boolean; // show the "is it a fit?" decision card
      text: string;
      words: number; // how many words are visible so far
    };

type Props = {
  msg: Msg;
  ctx: Args; // what ChatGPT learned about the user earlier in the chat
  onOpenApp: () => void;
  onTryDemo: () => void;
  demoStarted: boolean;
};

const initials = (name: string) =>
  name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2);

export default function Message({ msg, ctx, onOpenApp, onTryDemo, demoStarted }: Props) {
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

  return (
    <div className="msg msg--assistant">
      {(msg.phase === "thinking" || msg.phase === "connect") && <p className="shimmer">{msg.status}</p>}

      {(msg.phase === "answering" || msg.phase === "done") && msg.call && (
        <button className="app-ref" onClick={onOpenApp}>
          <AppIcon size={32} />
          <span className="app-ref__body">
            <span className="app-ref__name">{APP.name}</span>
            <span className="app-ref__tool">{TOOLS[msg.call.tool]?.title} · updated in the demo panel</span>
          </span>
          <span className="app-ref__open">Open</span>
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
                Try {APP.name} live <span className="suggest__badge">Live demo</span>
              </p>
              <p className="suggest__sub">
                Set up for your team: {ctx.team_size ?? 20} people · {ctx.workload ?? "BI + engineering"} · sample data
              </p>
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
                {fill(r, ctx)}
              </li>
            ))}
          </ul>
          <p className="fit__tradeoff">{FIT.tradeoff}</p>
          <div className="fit__actions">
            <button className="suggest__btn">{APP.trialCta}</button>
            <button className="fit__secondary">{FIT.secondaryCta}</button>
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
