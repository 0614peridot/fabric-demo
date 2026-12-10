import AppWidget, { AppIcon, AppLabel, ToolCall } from "./AppWidget";
import { APP, CANDIDATES, RECOMMENDATION } from "../data/script";
import { Copy, More, Retry, Share, ThumbDown, ThumbUp } from "./Icons";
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
      text: string;
      words: number; // how many words are visible so far
    };

type Props = {
  msg: Msg;
  onExpand: (call: ToolCall | null) => void;
  onTryDemo: () => void;
  demoStarted: boolean;
};

export default function Message({ msg, onExpand, onTryDemo, demoStarted }: Props) {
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
        <div className="msg__app">
          <AppLabel />
          <AppWidget call={msg.call} onExpand={() => onExpand(msg.call)} />
        </div>
      )}

      {msg.words > 0 && (
        <p className="msg__text">
          {visible}
          {streaming && <span className="cursor" />}
        </p>
      )}

      {msg.discovery && msg.phase === "done" && (
        <div className="discovery">
          <ol className="candidates">
            {CANDIDATES.map((c, i) => (
              <li key={c.name} className="candidate" style={{ animationDelay: `${i * 90}ms` }}>
                <p>
                  <b>{c.name}</b>
                  {c.recommended && <span className="candidate__tag">Best fit</span>}
                </p>
                <p className="candidate__text">{c.summary}</p>
                <p className="candidate__text">
                  <i>Best for:</i> {c.bestFor}
                </p>
              </li>
            ))}
          </ol>

          <p className="msg__text discovery__rec">{RECOMMENDATION}</p>

          <div className="suggest">
            <AppIcon size={44} />
            <div className="suggest__body">
              <p className="suggest__title">
                {APP.name} <span className="suggest__badge">Live demo</span>
              </p>
              <p className="suggest__sub">Try it with sample data — no account needed.</p>
            </div>
            <button className="suggest__btn" onClick={onTryDemo} disabled={demoStarted}>
              {demoStarted ? "Demo opened" : "Try live demo"}
            </button>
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
