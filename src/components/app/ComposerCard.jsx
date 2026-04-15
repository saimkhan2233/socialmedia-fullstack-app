import { useState } from "react";
import Avatar from "../common/Avatar";

const postTypes = [
  { label: "Live Video", accent: "bg-rose-100 text-rose-600" },
  { label: "Photo Upload", accent: "bg-emerald-100 text-emerald-600" },
  { label: "Feeling", accent: "bg-amber-100 text-amber-600" },
];

function ComposerCard({ user, onCreatePost }) {
  const [draft, setDraft] = useState("");
  const [selectedType, setSelectedType] = useState("General Update");
  const [selectedImage, setSelectedImage] = useState(null);
  const [preview, setPreview] = useState("");
  const [posting, setPosting] = useState(false);

  const submitPost = async () => {
    const trimmed = draft.trim();
    if (!trimmed && !selectedImage) {
      return;
    }

    setPosting(true);
    await onCreatePost({
      content: trimmed,
      type: selectedType,
      imageFile: selectedImage,
    });
    setDraft("");
    setSelectedType("General Update");
    setSelectedImage(null);
    setPreview("");
    setPosting(false);
  };

  return (
    <div className="panel p-5">
      <div className="flex items-start gap-4">
        <Avatar name={user.name} src={user.avatar} className="h-12 w-12 rounded-2xl" />
        <div className="flex-1">
          <textarea
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            rows={3}
            className="w-full resize-none rounded-2xl bg-slate-100 px-5 py-4 text-sm text-slate-700 outline-none transition focus:bg-white focus:ring-2 focus:ring-brand-200"
            placeholder="What would you like to share today?"
          />

          <div className="mt-4 rounded-3xl border border-dashed border-slate-300 bg-slate-50 p-4">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <label className="block text-sm font-medium text-slate-700">
                Add photo from your device
                <input
                  type="file"
                  accept="image/*"
                  onChange={(event) => {
                    const file = event.target.files?.[0] ?? null;
                    setSelectedImage(file);
                    setPreview(file ? URL.createObjectURL(file) : "");
                  }}
                  className="mt-2 block w-full text-sm text-slate-500 file:mr-4 file:rounded-2xl file:border-0 file:bg-brand-600 file:px-4 file:py-2.5 file:font-semibold file:text-white hover:file:bg-brand-700"
                />
              </label>
              {preview && (
                <img
                  src={preview}
                  alt="Post preview"
                  className="h-24 w-24 rounded-3xl object-cover"
                />
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <button
          onClick={() => setSelectedType("General Update")}
          className={`rounded-2xl px-4 py-3 text-sm font-medium transition hover:-translate-y-0.5 ${
            selectedType === "General Update"
              ? "bg-slate-100 text-slate-700 ring-2 ring-brand-300"
              : "bg-slate-100 text-slate-700"
          }`}
        >
          General Update
        </button>
        {postTypes.map((item) => (
          <button
            key={item.label}
            onClick={() => setSelectedType(item.label)}
            className={`rounded-2xl px-4 py-3 text-sm font-medium transition hover:-translate-y-0.5 ${item.accent} ${
              selectedType === item.label ? "ring-2 ring-brand-300" : ""
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-slate-500">
          Selected: <span className="font-medium text-slate-700">{selectedType}</span>
        </p>
        <button
          onClick={submitPost}
          disabled={posting || (!draft.trim() && !selectedImage)}
          className="rounded-2xl bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:bg-slate-300"
        >
          {posting ? "Posting..." : "Post now"}
        </button>
      </div>
    </div>
  );
}

export default ComposerCard;
