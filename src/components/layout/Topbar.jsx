import { useState } from "react";

const navItems = ["Home", "Friends", "Watch", "Marketplace"];

function NavTabs() {
  const [activeTab, setActiveTab] = useState("Home");

  return (
    <div className="hidden flex-1 items-center justify-center gap-2 lg:flex">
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
  );
}

function SearchBox({ onSearchChange }) {
  return (
    <div className="hidden items-center gap-2 rounded-2xl bg-slate-100 px-4 py-3 lg:flex">
      <svg
        className="h-5 w-5 text-slate-400"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-4.35-4.35m1.85-5.15a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z" />
      </svg>
      <input
        className="w-48 bg-transparent text-sm outline-none"
        placeholder="Search posts, friends..."
        onChange={(event) => onSearchChange(event.target.value)}
      />
    </div>
  );
}

function Topbar({ user, onSearchChange }) {
  return (
    <header className="sticky top-0 z-20 border-b border-white/60 bg-white/75 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-600 text-lg font-bold text-white shadow-lg shadow-brand-300/40">
            S
          </div>
          <div>
            <h2 className="text-lg font-bold">SocialWave</h2>
            <p className="text-xs text-slate-500">Connect beyond the scroll</p>
          </div>
        </div>

        <NavTabs />

        <div className="flex items-center gap-3">
          <SearchBox onSearchChange={onSearchChange} />
          <button className="icon-button">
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
                d="M12 5v14m7-7H5"
              />
            </svg>
          </button>
          <img
            src={user.avatar}
            alt={user.name}
            className="h-12 w-12 rounded-2xl object-cover ring-4 ring-white"
          />
        </div>
      </div>
    </header>
  );
}

export default Topbar;

