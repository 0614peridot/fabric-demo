import { useState } from "react";
import { APP, Args } from "../data/script";
import { AppIcon } from "./AppWidget";
import { BrandMark, Check, Close, Shield } from "./Icons";
import "./ConnectModal.css";

/**
 * First-time "Try live demo" screen. In real ChatGPT an approval step appears the
 * first time an app is used. Here the demo runs on sample data, so no sign-in is needed.
 */
type Props = { shares: Args; onConnect: () => void; onCancel: () => void };

export default function ConnectModal({ shares, onConnect, onCancel }: Props) {
  // Details from the conversation that ChatGPT passes to the app (shown for transparency).
  const shared = Object.entries(shares).filter(([k]) => k !== "sample");
  const [connecting, setConnecting] = useState(false);

  const connect = () => {
    if (connecting) return;
    setConnecting(true);
    window.setTimeout(onConnect, 1200);
  };

  return (
    <div className="connect-backdrop" onClick={connecting ? undefined : onCancel}>
      <div className="connect" role="dialog" aria-modal="true" aria-label={`Try ${APP.name} live`} onClick={(e) => e.stopPropagation()}>
        <button className="icon-btn icon-btn--sm connect__close" aria-label="Close" onClick={onCancel} disabled={connecting}>
          <Close />
        </button>

        <div className="connect__logos">
          <span className="connect__logo connect__logo--gpt"><BrandMark size={26} /></span>
          <span className="connect__dots" aria-hidden><i /><i /><i /></span>
          <span className="connect__logo"><AppIcon size={48} /></span>
        </div>

        <h2 className="connect__title">Try {APP.name} live</h2>
        <p className="connect__by">Developed by {APP.developer}</p>
        <p className="connect__desc">{APP.description}</p>

        <div className="connect__box">
          <p className="connect__label">In this demo you can</p>
          <ul className="connect__perms">
            {APP.demoIncludes.map((p) => (
              <li key={p}><Check size={16} />{p}</li>
            ))}
          </ul>
        </div>

        {shared.length > 0 && (
          <div className="connect__shares">
            <p className="connect__label">Set up for your team, from this chat</p>
            <div className="connect__chips">
              {shared.map(([k, v]) => (
                <span key={k} className="app-placeholder__arg">
                  {k.replace(/_/g, " ")}: <b>{String(v)}</b>
                </span>
              ))}
            </div>
          </div>
        )}

        <p className="connect__note">
          <Shield size={16} />
          <span>
            Uses sample data — no account or sign-in needed. ChatGPT shares only these details with {APP.name}.
          </span>
        </p>

        <div className="connect__actions">
          <button className="connect__btn connect__btn--primary" onClick={connect} disabled={connecting}>
            {connecting ? <span className="spinner" aria-label="Starting" /> : "Start live demo"}
          </button>
          <button className="connect__btn" onClick={onCancel} disabled={connecting}>Not now</button>
        </div>
      </div>
    </div>
  );
}
