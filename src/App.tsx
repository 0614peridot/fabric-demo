import { useEffect, useRef, useState } from "react";
import Sidebar from "./components/Sidebar";
import TopBar from "./components/TopBar";
import Composer from "./components/Composer";
import Message, { Msg } from "./components/Message";
import AgentBrowser, { Job } from "./components/AgentBrowser";
import InsightsPanel, { InsightGroup } from "./components/InsightsPanel";
import { CHAT_TITLE, DEMO_PROMPT, GREETING, STEPS, Step, route } from "./data/script";
import "./App.css";

const WORD_MS = 45; // streaming speed

type Bot = Extract<Msg, { role: "assistant" }>;

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [draft, setDraft] = useState("");
  const [used, setUsed] = useState<string[]>([]); // scripted prompts already played
  const [busy, setBusy] = useState(false);
  const [browserStarted, setBrowserStarted] = useState(false); // ChatGPT's browser has been opened
  const [browserShown, setBrowserShown] = useState(false);
  const [job, setJob] = useState<Job | null>(null);
  const [insights, setInsights] = useState<InsightGroup[]>([]);
  const [showInsights, setShowInsights] = useState(false);
  const [session, setSession] = useState(0); // bump to reset the browser on "New chat"
  const timers = useRef<number[]>([]);
  const threadRef = useRef<HTMLDivElement>(null);
  const nextId = useRef(1);
  const replyFor = useRef<Record<number, Step>>({});

  const later = (fn: () => void, ms: number) => timers.current.push(window.setTimeout(fn, ms));
  const clearTimers = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };
  useEffect(() => clearTimers, []);

  // Ctrl + . (or Cmd + .) toggles the presenter "What we learn" panel.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === ".") {
        e.preventDefault();
        setShowInsights((v) => !v);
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

  const update = (id: number, patch: Partial<Bot> | ((m: Bot) => Partial<Bot>)) =>
    setMessages((ms) =>
      ms.map((m) =>
        m.id === id && m.role === "assistant" ? { ...m, ...(typeof patch === "function" ? patch(m) : patch) } : m,
      ),
    );

  /** Reply streams word by word, then the step's signals land in the insights panel. */
  const stream = (botId: number, step: Step) => {
    update(botId, { phase: "answering" });
    const total = step.reply.split(" ").length;
    for (let i = 1; i <= total; i++) later(() => update(botId, { words: i }), i * WORD_MS);
    later(() => {
      update(botId, { phase: "done" });
      setInsights((g) => [...g, { step: step.stage, items: step.insights }]);
      setBusy(false);
    }, total * WORD_MS + 150);
  };

  const send = (typed?: string) => {
    const text = (typed ?? draft).trim();
    if (!text || busy) return;
    const step = route(text, used);
    if (!step) return;
    const userId = nextId.current++;
    const botId = nextId.current++;
    replyFor.current[botId] = step;

    setDraft("");
    setBusy(true);
    setUsed((u) => [...u, step.prompt]);
    setMessages((ms) => [
      ...ms,
      { id: userId, role: "user", text },
      {
        id: botId,
        role: "assistant",
        phase: "thinking",
        status: step.status,
        agent: step.actions ? { labels: step.actions.map((a) => a.label), done: 0 } : null,
        discovery: !!step.discovery,
        summary: !!step.summary,
        text: step.reply,
        words: 0,
      },
    ]);

    later(() => {
      if (step.actions) {
        // The agent works in ChatGPT's browser, next to the chat.
        update(botId, { phase: "working" });
        setBrowserStarted(true);
        setBrowserShown(true);
        setSidebarOpen(false);
        setJob({ id: botId, actions: step.actions });
      } else {
        stream(botId, step);
      }
    }, step.thinkMs);
  };

  const onProgress = (id: number, done: number) => update(id, (m) => ({ agent: m.agent && { ...m.agent, done } }));
  const onDone = (id: number) => later(() => stream(id, replyFor.current[id]), 300);

  const newChat = () => {
    clearTimers();
    setMessages([]);
    setDraft("");
    setUsed([]);
    setBusy(false);
    setBrowserStarted(false);
    setBrowserShown(false);
    setJob(null);
    setInsights([]);
    setSession((n) => n + 1);
  };

  const empty = messages.length === 0;
  const scripted = STEPS.find((st) => !used.includes(st.prompt))?.prompt ?? null;
  const lastBot = [...messages].reverse().find((m): m is Bot => m.role === "assistant");
  // Suggested next steps once the demo is open: the scripted steps not played yet.
  const chips =
    browserStarted && !busy && lastBot?.phase === "done" ? STEPS.filter((st) => st.label && !used.includes(st.prompt)) : [];
  const composer = <Composer value={draft} onChange={setDraft} onSend={() => send()} busy={busy} scripted={scripted} />;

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
          <div className={`split${browserShown ? " split--open" : ""}`}>
            <div className="chat-col">
              <div className="thread" ref={threadRef}>
                <div className="thread__inner">
                  {messages.map((m) => (
                    <Message
                      key={m.id}
                      msg={m}
                      onOpenBrowser={() => setBrowserShown(true)}
                      onTryDemo={() => send(DEMO_PROMPT)}
                      demoStarted={browserStarted}
                    />
                  ))}
                  {chips.length > 0 && (
                    <div className="chips">
                      {chips.map((c) => (
                        <button key={c.prompt} className="chip" onClick={() => send(c.prompt)}>
                          {c.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
              <div className="bottom">
                {composer}
                <p className="disclaimer">ChatGPT can make mistakes. Check important info.</p>
              </div>
            </div>

            {/* Stays mounted once opened, so the demo keeps its state when hidden. */}
            {browserStarted && (
              <div className="browser-slot" hidden={!browserShown}>
                <AgentBrowser
                  key={session}
                  job={job}
                  onProgress={onProgress}
                  onDone={onDone}
                  onClose={() => setBrowserShown(false)}
                />
              </div>
            )}
          </div>
        )}
      </main>

      {showInsights && <InsightsPanel groups={insights} onClose={() => setShowInsights(false)} />}
    </div>
  );
}
