import { useState } from "react";

const postTypes = [
  { label: "Live Video", accent: "bg-rose-100 text-rose-600" },
  { label: "Photo Upload", accent: "bg-emerald-100 text-emerald-600" },
  { label: "Feeling", accent: "bg-amber-100 text-amber-600" },
];

function PostTypeButton({ item, isActive, onSelect }) {
  return (
    <button
      onClick={() => onSelect(item.label)}
      className={`rounded-2xl px-4 py-3 text-sm font-medium transition hover:-translate-y-0.5 ${item.accent} ${
        isActive ? "ring-2 ring-brand-300" : ""
      }`}
    >
      {item.label}
    </button>
  );
}

function ComposerInput({ value, onChange }) {
  return (
    <textarea
      value={value}
      onChange={(event) => onChange(event.target.value)}
      rows={3}
      className="w-full resize-none rounded-2xl bg-slate-100 px-5 py-4 text-sm text-slate-700 outline-none transition focus:bg-white focus:ring-2 focus:ring-brand-200"
      placeholder="What would you like to share today?"
    />
  );
}

function CreatePostCard({ user, onCreatePost }) {
  const [draft, setDraft] = useState("");
  const [selectedType, setSelectedType] = useState("General Update");

  const submitPost = () => {
    const trimmed = draft.trim();
    if (!trimmed) {
      return;
    }

    onCreatePost(trimmed, selectedType);
    setDraft("");
    setSelectedType("General Update");
  };

  return (
    <div className="panel p-5">
      <div className="flex items-center gap-4">
        <img
          src={user.avatar}
          alt={user.name}
          className="h-12 w-12 rounded-2xl object-cover"
        />
        <div className="flex-1">
          <ComposerInput value={draft} onChange={setDraft} />
        </div>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <PostTypeButton
          item={{ label: "General Update", accent: "bg-slate-100 text-slate-700" }}
          isActive={selectedType === "General Update"}
          onSelect={setSelectedType}
        />
        {postTypes.map((item) => (
          <PostTypeButton
            key={item.label}
            item={item}
            isActive={selectedType === item.label}
            onSelect={setSelectedType}
          />
        ))}
      </div>

      <div className="mt-4 flex items-center justify-between">
        <p className="text-sm text-slate-500">
          Selected: <span className="font-medium text-slate-700">{selectedType}</span>
        </p>
        <button
          onClick={submitPost}
          disabled={!draft.trim()}
          className="rounded-2xl bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:bg-slate-300"
        >
          Post now
        </button>
      </div>
    </div>
  );
}

export default CreatePostCard;

