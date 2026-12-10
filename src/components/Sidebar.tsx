import { HISTORY, USER } from "../data/script";
import { BrandMark, Folder, Grid, Library, NewChat, Search, SidebarToggle } from "./Icons";
import "./Sidebar.css";

type Props = { activeTitle: string | null; onNewChat: () => void; onCollapse: () => void };

export default function Sidebar({ activeTitle, onNewChat, onCollapse }: Props) {
  return (
    <aside className="sidebar">
      <div className="sidebar__top">
        <button className="icon-btn sidebar__logo" aria-label="ChatGPT" onClick={onNewChat}>
          <BrandMark />
        </button>
        <button className="icon-btn" aria-label="Close sidebar" onClick={onCollapse}>
          <SidebarToggle />
        </button>
      </div>

      <nav className="sidebar__scroll">
        <ul className="sidebar__group">
          <li>
            <button className="sb-item" onClick={onNewChat}>
              <NewChat /> New chat
            </button>
          </li>
          <li>
            <button className="sb-item">
              <Search /> Search chats
            </button>
          </li>
          <li>
            <button className="sb-item">
              <Library /> Library
            </button>
          </li>
        </ul>

        <ul className="sidebar__group">
          <li>
            <button className="sb-item">
              <Grid /> GPTs
            </button>
          </li>
          <li>
            <button className="sb-item">
              <Folder /> Projects
            </button>
          </li>
        </ul>

        <h2 className="sidebar__label">Chats</h2>
        <ul className="sidebar__group">
          {activeTitle && (
            <li>
              <button className="sb-item sb-item--chat is-active">{activeTitle}</button>
            </li>
          )}
          {HISTORY.map((t) => (
            <li key={t}>
              <button className="sb-item sb-item--chat">{t}</button>
            </li>
          ))}
        </ul>
      </nav>

      <div className="sidebar__profile">
        <button className="sb-item sb-item--profile">
          <span className="avatar">{USER.initials}</span>
          <span className="sidebar__who">
            <span>{USER.name}</span>
            <span className="sidebar__plan">{USER.plan}</span>
          </span>
        </button>
      </div>
    </aside>
  );
}
