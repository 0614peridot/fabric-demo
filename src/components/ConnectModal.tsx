import { useState } from "react";
import { APP } from "../data/script";
import { AppIcon } from "./AppWidget";
import { BrandMark, Close, Shield } from "./Icons";
import "./ConnectModal.css";

/**
 * ChatGPT's standard first-use connect screen. The app can't design this screen —
 * it only supplies its name, icon, developer and description.
 * (Team-specific setup is shown inside the app's own screen instead.)
 */
export default function ConnectModal({ onConnect, onCancel }: { onConnect: () => void; onCancel: () => void }) {
  const [connecting, setConnecting] = useState(false);

  const connect = () => {
    if (connecting) return;
    setConnecting(true);
    window.setTimeout(onConnect, 1200);
  };

  return (
    <div className="connect-backdrop" onClick={connecting ? undefined : onCancel}>
      <div className="connect" role="dialog" aria-modal="true" aria-label={`Connect ${APP.name}`} onClick={(e) => e.stopPropagation()}>
        <button className="icon-btn icon-btn--sm connect__close" aria-label="Close" onClick={onCancel} disabled={connecting}>
          <Close />
        </button>

        <div className="connect__logos">
          <span className="connect__logo connect__logo--gpt"><BrandMark size={26} /></span>
          <span className="connect__dots" aria-hidden><i /><i /><i /></span>
          <span className="connect__logo"><AppIcon size={48} /></span>
        </div>

        <h2 className="connect__title">Connect {APP.name}</h2>
        <p className="connect__by">Developed by {APP.developer}</p>
        <p className="connect__desc">{APP.description}</p>

        <p className="connect__note">
          <Shield size={16} />
          <span>
            When you use {APP.name}, ChatGPT may share relevant parts of this conversation with it. You can disconnect any time in Settings.
          </span>
        </p>

        <div className="connect__actions">
          <button className="connect__btn connect__btn--primary" onClick={connect} disabled={connecting}>
            {connecting ? <span className="spinner" aria-label="Connecting" /> : "Connect"}
          </button>
          <button className="connect__btn" onClick={onCancel} disabled={connecting}>Cancel</button>
        </div>
      </div>
    </div>
  );
}
