import { useEffect, useRef, useState } from "react";
import { APP } from "../data/script";
import { ArrowUp, Globe, Mic, Paperclip, Plus, Sparkle, Stop, Voice } from "./Icons";
import "./Composer.css";

type Props = {
  value: string;
  onChange: (v: string) => void;
  onSend: () => void;
  busy: boolean;
  /** Next scripted prompt. Any key types its next letter ("magic typing"). */
  scripted: string | null;
};

export default function Composer({ value, onChange, onSend, busy, scripted }: Props) {
  const ref = useRef<HTMLTextAreaElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  // Auto-grow the box with its text.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = Math.min(el.scrollHeight, 200) + "px";
  }, [value]);

  useEffect(() => {
    ref.current?.focus();
  }, [busy]);

  const onKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      if (!busy && value.trim()) onSend();
      return;
    }
    if (!scripted || e.metaKey || e.ctrlKey || e.altKey) return;
    const following = scripted.startsWith(value) && value.length < scripted.length;
    if (e.key === "Tab" && following) {
      e.preventDefault();
      onChange(scripted);
    } else if (e.key.length === 1 && following) {
      e.preventDefault();
      onChange(scripted.slice(0, value.length + 1));
    }
  };

  const canSend = value.trim().length > 0;

  return (
    <div className="composer">
      <div className="composer__box" onClick={() => ref.current?.focus()}>
        <textarea
          ref={ref}
          className="composer__input"
          rows={1}
          placeholder="Ask anything"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={onKeyDown}
        />
        <div className="composer__bar">
          <div className="composer__left">
            <button
              className="icon-btn composer__plus"
              aria-label="Add files and more"
              onClick={(e) => {
                e.stopPropagation();
                setMenuOpen((o) => !o);
              }}
            >
              <Plus />
            </button>
            {menuOpen && (
              <div className="composer__menu" onClick={(e) => e.stopPropagation()}>
                <button className="menu-item" onClick={() => setMenuOpen(false)}>
                  <Paperclip /> Add photos &amp; files
                </button>
                <button className="menu-item" onClick={() => setMenuOpen(false)}>
                  <Globe /> Web search
                </button>
                <div className="menu-sep" />
                <button
                  className="menu-item"
                  onClick={() => {
                    onChange(`@${APP.name} `);
                    setMenuOpen(false);
                    ref.current?.focus();
                  }}
                >
                  {APP.icon ? <img src={APP.icon} alt="" width={20} height={20} /> : <Sparkle />} {APP.name}
                </button>
              </div>
            )}
          </div>
          <div className="composer__right">
            <button className="icon-btn" aria-label="Dictate">
              <Mic />
            </button>
            {busy ? (
              <button className="composer__send" aria-label="Stop">
                <Stop />
              </button>
            ) : canSend ? (
              <button className="composer__send" aria-label="Send" onClick={onSend}>
                <ArrowUp />
              </button>
            ) : (
              <button className="composer__send" aria-label="Voice mode">
                <Voice />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
