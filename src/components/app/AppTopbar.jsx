import { useState } from "react";
import Avatar from "../common/Avatar";

const navItems = ["Home", "Friends", "Watch", "Marketplace"];

function SearchBox({ onSearchChange }) {
  return (
    <div className="flex items-center gap-2 rounded-2xl bg-slate-100 px-4 py-3">
      <svg
        className="h-5 w-5 text-slate-400"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="m21 21-4.35-4.35m1.85-5.15a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z"
        />
      </svg>
      <input
        className="w-full min-w-0 bg-transparent text-sm outline-none md:w-48"
        placeholder="Search posts, friends..."
        onChange={(event) => onSearchChange(event.target.value)}
      />
    </div>
  );
}

function AppTopbar({
  user,
  onSearchChange,
  onLogout,
  onToggleSidebar,
  onToggleRightbar,
}) {
  const [activeTab, setActiveTab] = useState("Home");

  return (
    <header className="sticky top-0 z-20 border-b border-white/60 bg-white/75 backdrop-blur-xl">
      <div className="mx-auto flex max-w-[1380px] items-center justify-between gap-3 px-3 py-3 sm:px-4 xl:px-6">
        <div className="flex items-center gap-3">
          <button className="icon-button xl:hidden" onClick={onToggleSidebar}>
            <svg
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 7h16M4 12h16M4 17h16"
              />
            </svg>
          </button>
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-600 text-lg font-bold text-white shadow-lg shadow-brand-300/40">
            S
          </div>
          <div className="hidden sm:block">
            <h2 className="text-lg font-bold">SocialWave</h2>
            <p className="text-xs text-slate-500">Connect beyond the scroll</p>
          </div>
        </div>

        <div className="hidden flex-1 items-center justify-center gap-2 xl:flex">
          {navItems.map((item) => (
            <button
              key={item}
              onClick={() => setActiveTab(item)}
              className={`rounded-2xl px-5 py-3 text-sm font-medium transition ${
                item === activeTab
                  ? "bg-brand-50 text-brand-700"
                  : "text-slate-500 hover:bg-slate-100 hover:text-slate-900"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="hidden max-w-xs flex-1 md:block xl:max-w-sm">
          <SearchBox onSearchChange={onSearchChange} />
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <button className="icon-button xl:hidden" onClick={onToggleRightbar}>
            <svg
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 20h9M3 20h1m8-8h9M3 12h1m8-8h9M3 4h1m3 16h1m3-8h1m-4-8h1"
              />
            </svg>
          </button>
          <button
            className="hidden rounded-2xl bg-slate-100 px-4 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-200 lg:block"
            onClick={onLogout}
          >
            Log out
          </button>
          <Avatar
            name={user.name}
            src={user.avatar}
            className="h-12 w-12 rounded-2xl ring-4 ring-white"
          />
        </div>
      </div>

      <div className="mx-auto block max-w-[1380px] px-3 pb-3 md:hidden sm:px-4 xl:px-6">
        <SearchBox onSearchChange={onSearchChange} />
      </div>
    </header>
  );
}

export default AppTopbar;
