import { useState } from "react";
import Avatar from "../common/Avatar";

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

function FeedPostCard({ post, currentUser, onAddComment, onToggleLike }) {
  const [commentText, setCommentText] = useState("");
  const [commenting, setCommenting] = useState(false);
  const isLiked = post.likes?.includes(currentUser.id);
  const likesCount = post.likes?.length || 0;

  const submitComment = async () => {
    if (!commentText.trim()) {
      return;
    }

    setCommenting(true);
    await onAddComment(post.id, commentText);
    setCommentText("");
    setCommenting(false);
  };

  return (
    <article className="panel p-5">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <Avatar
            name={post.author.name}
            src={post.author.avatar}
            className="h-12 w-12 rounded-2xl"
          />
          <div>
            <h3 className="font-semibold">{post.author.name}</h3>
            <p className="text-sm text-slate-500">
              {post.author.username} • {post.createdLabel}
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
            className="h-[220px] w-full object-cover sm:h-[340px]"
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
            onClick={() => onToggleLike(post.id, isLiked)}
          />
          <ActionButton label="Comment" count={post.comments?.length || 0} />
          <ActionButton label="Share" count={1} />
        </div>
      </div>

      <div className="mt-5 border-t border-slate-100 pt-4">
        <div className="space-y-3">
          {(post.comments || []).map((comment) => (
            <div key={comment.id} className="rounded-3xl bg-slate-50 p-4">
              <div className="flex items-center gap-3">
                <Avatar
                  name={comment.author.name}
                  src={comment.author.avatar}
                  className="h-10 w-10 rounded-2xl"
                  textClassName="text-xs"
                />
                <div>
                  <p className="text-sm font-semibold text-slate-900">
                    {comment.author.name}
                  </p>
                  <p className="text-xs text-slate-500">
                    {comment.author.username} • {comment.createdAt}
                  </p>
                </div>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                {comment.text}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-4 flex flex-col gap-3 sm:flex-row">
          <input
            value={commentText}
            onChange={(event) => setCommentText(event.target.value)}
            placeholder="Write a comment..."
            className="min-w-0 flex-1 rounded-2xl bg-slate-100 px-4 py-3 text-sm outline-none transition focus:bg-white focus:ring-2 focus:ring-brand-200"
          />
          <button
            onClick={submitComment}
            disabled={commenting || !commentText.trim()}
            className="rounded-2xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-300"
          >
            {commenting ? "Sending..." : "Comment"}
          </button>
        </div>
      </div>
    </article>
  );
}

export default FeedPostCard;
