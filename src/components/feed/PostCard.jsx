import { useState } from "react";

function ActionButton({ label, count, isActive, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-2 rounded-2xl px-4 py-3 text-sm font-medium transition ${
        isActive
          ? "bg-brand-50 text-brand-700"
          : "text-slate-500 hover:bg-slate-100 hover:text-brand-700"
      }`}
    >
      <span>{label}</span>
      <span className="rounded-full bg-slate-100 px-2 py-1 text-xs text-slate-600">
        {count}
      </span>
    </button>
  );
}

function PostCard({ post }) {
  const [isLiked, setIsLiked] = useState(false);
  const likesCount = isLiked ? post.stats.likes + 1 : post.stats.likes;

  return (
    <article className="panel p-5">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <img
            src={post.author.avatar}
            alt={post.author.name}
            className="h-12 w-12 rounded-2xl object-cover"
          />
          <div>
            <h3 className="font-semibold">{post.author.name}</h3>
            <p className="text-sm text-slate-500">
              {post.author.handle} • {post.time}
            </p>
          </div>
        </div>
        <button className="icon-button h-10 w-10 rounded-xl">
          <svg
            className="h-5 w-5"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <circle cx="5" cy="12" r="1.8" />
            <circle cx="12" cy="12" r="1.8" />
            <circle cx="19" cy="12" r="1.8" />
          </svg>
        </button>
      </div>

      <p className="mt-4 text-[15px] leading-7 text-slate-600">{post.content}</p>

      {post.image && (
        <div className="mt-4 overflow-hidden rounded-[26px]">
          <img
            src={post.image}
            alt="Post attachment"
            className="h-[340px] w-full object-cover"
          />
        </div>
      )}

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
        <div className="flex items-center gap-2 text-sm text-slate-500">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-600 text-xs font-semibold text-white">
            {likesCount}
          </span>
          People appreciated this post
        </div>

        <div className="flex flex-wrap gap-2">
          <ActionButton
            label={isLiked ? "Liked" : "Like"}
            count={likesCount}
            isActive={isLiked}
            onClick={() => setIsLiked((liked) => !liked)}
          />
          <ActionButton label="Comment" count={post.stats.comments} />
          <ActionButton label="Share" count={post.stats.shares} />
        </div>
      </div>
    </article>
  );
}

export default PostCard;

