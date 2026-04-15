import { useState } from "react";
import Avatar from "../common/Avatar";

const shortcuts = [
  "My Feed",
  "Saved Posts",
  "Groups",
  "Events",
  "Memories",
  "Pages",
];

function ProfileSidebar({ user, onSaveProfile }) {
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(user.name);
  const [avatarFile, setAvatarFile] = useState(null);
  const [preview, setPreview] = useState(user.avatar);
  const [saving, setSaving] = useState(false);

  const submitProfile = async (event) => {
    event.preventDefault();
    setSaving(true);
    await onSaveProfile({ name, avatarFile });
    setSaving(false);
    setAvatarFile(null);
    setIsEditing(false);
  };

  return (
    <aside className="space-y-6 xl:sticky xl:top-24">
      <div className="panel p-5">
        <div className="flex items-center gap-4">
          <Avatar
            name={user.name}
            src={preview || user.avatar}
            className="h-16 w-16 rounded-3xl"
            textClassName="text-lg"
          />
          <div>
            <h3 className="text-lg font-semibold">{user.name}</h3>
            <p className="text-sm text-slate-500">{user.username}</p>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-3 gap-3 text-center">
          <div className="rounded-2xl bg-slate-50 p-3">
            <p className="text-lg font-bold">128</p>
            <p className="text-xs text-slate-500">Followers</p>
          </div>
          <div className="rounded-2xl bg-slate-50 p-3">
            <p className="text-lg font-bold">96</p>
            <p className="text-xs text-slate-500">Following</p>
          </div>
          <div className="rounded-2xl bg-slate-50 p-3">
            <p className="text-lg font-bold">12</p>
            <p className="text-xs text-slate-500">Posts</p>
          </div>
        </div>

        <button
          className="mt-5 w-full rounded-2xl bg-brand-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-brand-700"
          onClick={() => setIsEditing((current) => !current)}
        >
          {isEditing ? "Close editor" : "Edit profile"}
        </button>

        {isEditing && (
          <form className="mt-4 space-y-4" onSubmit={submitProfile}>
            <label className="block">
              <span className="mb-2 block text-sm font-medium text-slate-700">
                Display name
              </span>
              <input
                value={name}
                onChange={(event) => setName(event.target.value)}
                className="w-full rounded-2xl bg-slate-50 px-4 py-3 text-sm outline-none ring-1 ring-transparent transition focus:bg-white focus:ring-brand-200"
              />
            </label>

            <label className="block">
              <span className="mb-2 block text-sm font-medium text-slate-700">
                Profile picture
              </span>
              <input
                type="file"
                accept="image/*"
                onChange={(event) => {
                  const file = event.target.files?.[0] ?? null;
                  setAvatarFile(file);
                  setPreview(file ? URL.createObjectURL(file) : user.avatar);
                }}
                className="block w-full text-sm text-slate-500 file:mr-4 file:rounded-2xl file:border-0 file:bg-slate-900 file:px-4 file:py-2.5 file:font-semibold file:text-white"
              />
            </label>

            <button
              type="submit"
              disabled={saving || !name.trim()}
              className="w-full rounded-2xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-300"
            >
              {saving ? "Saving..." : "Save changes"}
            </button>
          </form>
        )}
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

export default ProfileSidebar;
