const shortcuts = [
  "My Feed",
  "Saved Posts",
  "Groups",
  "Events",
  "Memories",
  "Pages",
];

function Sidebar({ user }) {
  return (
    <aside className="space-y-6">
      <div className="panel p-5">
        <div className="flex items-center gap-4">
          <img
            src={user.avatar}
            alt={user.name}
            className="h-16 w-16 rounded-3xl object-cover"
          />
          <div>
            <h3 className="text-lg font-semibold">{user.name}</h3>
            <p className="text-sm text-slate-500">{user.username}</p>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-3 gap-3 text-center">
          <div className="rounded-2xl bg-slate-50 p-3">
            <p className="text-lg font-bold">1.2k</p>
            <p className="text-xs text-slate-500">Followers</p>
          </div>
          <div className="rounded-2xl bg-slate-50 p-3">
            <p className="text-lg font-bold">185</p>
            <p className="text-xs text-slate-500">Following</p>
          </div>
          <div className="rounded-2xl bg-slate-50 p-3">
            <p className="text-lg font-bold">46</p>
            <p className="text-xs text-slate-500">Posts</p>
          </div>
        </div>
      </div>

      <div className="panel p-4">
        <p className="px-3 pb-3 text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
          Shortcuts
        </p>
        <nav className="space-y-1">
          {shortcuts.map((item) => (
            <button key={item} className="nav-chip w-full">
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-100">
                {item.charAt(0)}
              </span>
              {item}
            </button>
          ))}
        </nav>
      </div>
    </aside>
  );
}

export default Sidebar;

