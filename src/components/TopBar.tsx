import { ChevronDown, More, Share, SidebarToggle, NewChat } from "./Icons";
import "./TopBar.css";

type Props = { sidebarOpen: boolean; onOpenSidebar: () => void; onNewChat: () => void; hasChat: boolean };

export default function TopBar({ sidebarOpen, onOpenSidebar, onNewChat, hasChat }: Props) {
  return (
    <header className="topbar">
      <div className="topbar__left">
        {!sidebarOpen && (
          <>
            <button className="icon-btn" aria-label="Open sidebar" onClick={onOpenSidebar}>
              <SidebarToggle />
            </button>
            <button className="icon-btn" aria-label="New chat" onClick={onNewChat}>
              <NewChat />
            </button>
          </>
        )}
        <button className="model-picker">
          ChatGPT <ChevronDown />
        </button>
      </div>
      <div className="topbar__right">
        {hasChat && (
          <button className="topbar__share">
            <Share size={18} /> Share
          </button>
        )}
        <button className="icon-btn" aria-label="More">
          <More />
        </button>
      </div>
    </header>
  );
}
