import { useEffect, useRef, useState } from "react";
import Sidebar from "./components/Sidebar";
import TopBar from "./components/TopBar";
import Composer from "./components/Composer";
import Message, { Msg } from "./components/Message";
import { AppContent, AppLabel, ToolCall } from "./components/AppWidget";
import ConnectModal from "./components/ConnectModal";
import HowItWorks from "./components/HowItWorks";
import { Close } from "./components/Icons";
import { APP, Args, CANCEL_REPLY, TOOLS, CHAT_TITLE, DEMO_PROMPT, GREETING, PLAIN_REPLY, STEPS, fill, route } from "./data/script";
import "./App.css";

const WORD_MS = 45; // streaming speed

type Pending = { botId: number; thinkMs: number; status: string; reply: string; call: ToolCall };

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [draft, setDraft] = useState("");
  const [used, setUsed] = useState<string[]>([]); // scripted prompts already sent
  const [busy, setBusy] = useState(false);
  const [panel, setPanel] = useState(false); // demo docked side by side with the chat
  // Connection to the app lasts until the page is reloaded.
  const [connected, setConnected] = useState(false);
  const [pending, setPending] = useState<Pending | null>(null); // waiting on the connect screen
  const [showModal, setShowModal] = useState(false);
  const [firstConnect, setFirstConnect] = useState(false); // did the latest request need approval?
  const [showHow, setShowHow] = useState(false);
  const timers = useRef<number[]>([]);
  const threadRef = useRef<HTMLDivElement>(null);
  const nextId = useRef(1);
  // What ChatGPT has learned about the user so far (e.g. team size). Passed to the app.
  const [ctx, setCtx] = useState<Args>({});
  const ctxRef = useRef<Args>({});

  const later = (fn: () => void, ms: number) => timers.current.push(window.setTimeout(fn, ms));
  const clearTimers = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };
  useEffect(() => clearTimers, []);

  // Ctrl + . (or Cmd + .) toggles the presenter "How it works" panel.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === ".") {
        e.preventDefault();
        setShowHow((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Keep the newest message in view.
  useEffect(() => {
    const el = threadRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [messages]);

  const update = (id: number, patch: Partial<Extract<Msg, { role: "assistant" }>>) =>
    setMessages((ms) => ms.map((m) => (m.id === id && m.role === "assistant" ? { ...m, ...patch } : m)));

  /** Thinking → (app appears) → reply streams word by word. */
  const run = (botId: number, thinkMs: number, status: string, reply: string, hasApp: boolean) => {
    update(botId, { phase: "thinking", status, text: reply });
    const textDelay = hasApp ? 700 : 0;
    later(() => {
      update(botId, { phase: "answering" });
      if (hasApp) {
        setPanel(true);
        setSidebarOpen(false); // make room, like a side-by-side canvas
      }
    }, thinkMs);
    const total = reply.split(" ").length;
    for (let i = 1; i <= total; i++) {
      later(() => update(botId, { words: i }), thinkMs + textDelay + i * WORD_MS);
    }
    later(() => {
      update(botId, { phase: "done" });
      setBusy(false);
    }, thinkMs + textDelay + total * WORD_MS + 150);
  };

  const send = (typed?: string) => {
    const text = (typed ?? draft).trim();
    if (!text || busy) return;
    const userId = nextId.current++;
    const botId = nextId.current++;

    // 1) ChatGPT decides whether an app feature fits, and pulls details from the prompt.
    const step = route(text);
    if (step?.remember) {
      ctxRef.current = { ...ctxRef.current, ...step.remember(text) };
      setCtx(ctxRef.current);
    }
    const known = ctxRef.current;
    const call: ToolCall | null = step?.tool ? { tool: step.tool, args: step.args(text, known) } : null;
    const reply = step ? fill(step.reply, { ...known, ...call?.args }) : PLAIN_REPLY;
    const thinkMs = step ? step.thinkMs : 900;
    const status = step ? step.status : "Thinking";

    setDraft("");
    setBusy(true);
    if (step) setUsed((u) => [...u, step.prompt]);
    setMessages((ms) => [
      ...ms,
      { id: userId, role: "user", text },
      { id: botId, role: "assistant", phase: "thinking", status, call, discovery: !!step?.discovery, summary: !!step?.summary, text: reply, words: 0 },
    ]);

    // 2) First time using the app → ask to connect before anything is shared.
    if (call && !connected) {
      setFirstConnect(true);
      update(botId, { phase: "connect" });
      setPending({ botId, thinkMs, status, reply, call });
      later(() => {
        update(botId, { phase: "connect", status: `Waiting for you to connect ${APP.name}` });
        setShowModal(true);
      }, 700);
      return;
    }
    setFirstConnect(false);
    later(() => run(botId, thinkMs, status, reply, !!call), 0);
  };

  const onConnect = () => {
    setConnected(true);
    setShowModal(false);
    if (pending) run(pending.botId, pending.thinkMs, pending.status, pending.reply, true);
    setPending(null);
  };

  const onCancel = () => {
    setShowModal(false);
    if (pending) {
      update(pending.botId, { call: null });
      run(pending.botId, 400, "Thinking", CANCEL_REPLY, false);
    }
    setPending(null);
  };

  const newChat = () => {
    clearTimers();
    setMessages([]);
    setDraft("");
    setUsed([]);
    setBusy(false);
    setPanel(false);
    setShowModal(false);
    setPending(null);
    ctxRef.current = {};
    setCtx({});
  };

  const empty = messages.length === 0;
  const scripted = STEPS.find((st) => !used.includes(st.prompt))?.prompt ?? null;
  const lastUser = [...messages].reverse().find((m) => m.role === "user");
  const lastBot = [...messages].reverse().find((m): m is Extract<Msg, { role: "assistant" }> => m.role === "assistant");
  // Follow-up suggestions after an app answer: the demo features not tried yet.
  const chips =
    connected && !busy && lastBot?.phase === "done" && lastBot.call
      ? STEPS.filter((st) => st.label && !used.includes(st.prompt))
      : [];
  const chipRow =
    chips.length > 0 ? (
      <div className="chips">
        {chips.map((c) => (
          <button key={c.prompt} className="chip" onClick={() => send(c.prompt)}>
            {c.label}
          </button>
        ))}
      </div>
    ) : null;
  // The app screen always shows the latest app result (it updates as you keep asking).
  const lastApp = [...messages].reverse().find((m): m is Extract<Msg, { role: "assistant" }> => m.role === "assistant" && !!m.call && (m.phase === "answering" || m.phase === "done"));
  const composer = <Composer value={draft} onChange={setDraft} onSend={() => send()} busy={busy} scripted={scripted} />;

  // The demo panel shows "updating" while ChatGPT is calling the app again.
  const updating = !!lastBot?.call && (lastBot.phase === "thinking" || lastBot.phase === "connect");

  return (
    <div className="app">
      {sidebarOpen && (
        <Sidebar activeTitle={empty ? null : CHAT_TITLE} onNewChat={newChat} onCollapse={() => setSidebarOpen(false)} />
      )}

      <main className="main">
        <TopBar sidebarOpen={sidebarOpen} onOpenSidebar={() => setSidebarOpen(true)} onNewChat={newChat} hasChat={!empty} />

        {empty ? (
          <div className="home">
            <h1 className="home__title">{GREETING}</h1>
            {composer}
          </div>
        ) : (
          <div className={`split${panel && lastApp ? " split--open" : ""}`}>
            <div className="chat-col">
              <div className="thread" ref={threadRef}>
                <div className="thread__inner">
                  {messages.map((m) => (
                    <Message key={m.id} msg={m} ctx={ctx}
                      onOpenApp={() => setPanel(true)}
                      onTryDemo={() => send(DEMO_PROMPT)}
                      demoStarted={connected || !!pending} />
                  ))}
                  {chipRow}
                </div>
              </div>
              <div className="bottom">
                {composer}
                <p className="disclaimer">ChatGPT can make mistakes. Check important info.</p>
              </div>
            </div>

            {panel && lastApp && (
              <aside className="app-side" aria-label={`${APP.name} demo`}>
                <div className="app-side__bar">
                  <AppLabel />
                  <span className="app-side__tool">{TOOLS[lastApp.call!.tool]?.title}</span>
                  <button className="icon-btn icon-btn--sm" aria-label="Close" onClick={() => setPanel(false)}>
                    <Close />
                  </button>
                </div>
                <div className="app-side__body">
                  <AppContent key={lastApp.id} call={lastApp.call} fullscreen />
                  {updating && (
                    <div className="app-side__updating">
                      <span className="spinner spinner--dark" />
                      <span>{APP.name} is updating…</span>
                    </div>
                  )}
                </div>
              </aside>
            )}
          </div>
        )}
      </main>

      {showHow && (
        <HowItWorks
          prompt={lastUser?.role === "user" ? lastUser.text : null}
          msg={lastBot ?? null}
          firstConnect={firstConnect}
          onClose={() => setShowHow(false)}
        />
      )}

      {showModal && <ConnectModal onConnect={onConnect} onCancel={onCancel} />}
    </div>
  );
}
