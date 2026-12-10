import { APP, TOOLS } from "../data/script";
import { Check, Close } from "./Icons";
import type { Msg } from "./Message";
import "./HowItWorks.css";

type Bot = Extract<Msg, { role: "assistant" }>;

/**
 * Presenter panel (Ctrl + .) that shows what happens behind the scenes
 * for the latest message: prompt → ChatGPT picks a tool → MCP server → app → reply.
 */
export default function HowItWorks({
  prompt,
  msg,
  firstConnect,
  onClose,
}: {
  prompt: string | null;
  msg: Bot | null;
  firstConnect: boolean;
  onClose: () => void;
}) {
  const call = msg?.call ?? null;
  // How far along the latest request is (0 = nothing yet).
  const reached = !msg
    ? 0
    : !call
      ? msg.phase === "done" ? 9 : msg.phase === "answering" ? 3 : 2
      : { connect: 3, thinking: 4, answering: 6, done: 7 }[msg.phase];

  const argText = call
    ? Object.entries(call.args)
        .map(([k, v]) => `${k}: ${typeof v === "number" ? v : `"${v}"`}`)
        .join(", ")
    : "";

  const steps = call
    ? [
        { title: "You type a request", body: <q>{prompt}</q> },
        {
          title: "ChatGPT picks an app feature",
          body: (
            <>
              <p>
                It decides <b>{APP.name}</b> can help, chooses the feature <b>{TOOLS[call.tool]?.title}</b> and passes along
                details from your sentence and from earlier in the chat.
              </p>
              <code>
                {call.tool}({"{"} {argText} {"}"})
              </code>
            </>
          ),
        },
        {
          title: firstConnect ? "You start the live demo (first time only)" : "Demo already running",
          body: firstConnect
            ? `ChatGPT asks before it opens ${APP.name}. It runs on sample data, so no account is needed.`
            : `${APP.name} was started earlier, so it answers right away.`,
        },
        {
          title: `${APP.name}’s MCP server does the work`,
          body: "It runs the feature and sends back two things: the data, and the screen to show it in.",
        },
        { title: "The demo updates next to the chat", body: "The app’s screen opens beside the conversation and changes with each request." },
        { title: "ChatGPT writes the reply", body: "It reads the data the app returned and explains it in plain words." },
      ]
    : msg?.summary
      ? [
          { title: "You ask whether to decide", body: <q>{prompt}</q> },
          {
            title: "ChatGPT pulls together what it knows",
            body: "Your team’s needs from the start of the chat, plus what you tried in the demo.",
          },
          {
            title: "It gives a fit summary and a next step",
            body: "Honest trade-offs included, with a trial that keeps your demo setup.",
          },
        ]
      : msg?.discovery
      ? [
          { title: "You ask for options", body: <q>{prompt}</q> },
          {
            title: "ChatGPT compares similar tools",
            body: "It lists a few candidates and explains what each is best for.",
          },
          {
            title: `It recommends ${APP.name} for your needs`,
            body: "Based on what you described about your team.",
          },
          {
            title: "It offers a live demo",
            body: `${APP.name} is an app (MCP server) ChatGPT can open right here, so you can try it before you decide.`,
          },
        ]
      : [
        { title: "You type a request", body: <q>{prompt}</q> },
        {
          title: "ChatGPT answers on its own",
          body: `Nothing in the request needs ${APP.name}, so no app is called.`,
        },
      ];

  return (
    <aside className="how" aria-label="How it works">
      <div className="how__head">
        <div>
          <p className="how__eyebrow">Behind the scenes</p>
          <h2 className="how__title">How it works</h2>
        </div>
        <button className="icon-btn icon-btn--sm" aria-label="Close" onClick={onClose}>
          <Close />
        </button>
      </div>

      {!msg ? (
        <p className="how__empty">Send a message to see what happens step by step.</p>
      ) : (
        <ol className="how__steps">
          {steps.map((s, i) => {
            const n = i + 1;
            const state = n < reached ? "done" : n === reached ? "active" : "todo";
            return (
              <li key={i} className={`how__step how__step--${state}`}>
                <span className="how__dot">{state === "done" ? <Check size={14} /> : n}</span>
                <div className="how__body">
                  <p className="how__step-title">{s.title}</p>
                  <div className="how__step-text">{s.body}</div>
                </div>
              </li>
            );
          })}
        </ol>
      )}

      <p className="how__hint">Ctrl + . to hide · Reload the page to reset the demo</p>
    </aside>
  );
}
