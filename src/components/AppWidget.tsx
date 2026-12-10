import { APP } from "../data/script";
import { Sparkle } from "./Icons";
import "./AppWidget.css";

/** Fabric's app icon (placeholder until a real icon is added in script.ts). */
export function AppIcon({ size = 22 }: { size?: number }) {
  return (
    <span className="app-label__icon" style={{ width: size, height: size }}>
      {APP.icon ? <img src={APP.icon} alt="" width={size} height={size} /> : <Sparkle size={Math.round(size * 0.64)} />}
    </span>
  );
}
