import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import StoriesBar from "../components/feed/StoriesBar";
import AppTopbar from "../components/app/AppTopbar";
import ComposerCard from "../components/app/ComposerCard";
import FeedPostCard from "../components/app/FeedPostCard";
import InsightsPanel from "../components/app/InsightsPanel";
import ProfileSidebar from "../components/app/ProfileSidebar";
import { useAuth } from "../context/AuthContext";
import { stories } from "../data/mockData";
import { usePosts } from "../lib/socialStore";

function HomePage() {
  const navigate = useNavigate();
  const { currentUser, logOut, updateUserProfile } = useAuth();
  const [searchText, setSearchText] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [rightbarOpen, setRightbarOpen] = useState(false);
  const { posts, loading, createPost, addComment, toggleLike } =
    usePosts(currentUser);

  const filteredPosts = useMemo(() => {
    const query = searchText.trim().toLowerCase();
    if (!query) {
      return posts;
    }

    return posts.filter((post) => {
      const haystack = [
        post.author.name,
        post.author.username,
        post.content,
        ...(post.comments || []).map((comment) => comment.text),
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(query);
    });
  }, [posts, searchText]);

  const handleLogout = async () => {
    await logOut();
    navigate("/login");
  };

  return (
    <div className="min-h-screen">
      <AppTopbar
        user={currentUser}
        onSearchChange={setSearchText}
        onLogout={handleLogout}
        onToggleSidebar={() => setSidebarOpen((current) => !current)}
        onToggleRightbar={() => setRightbarOpen((current) => !current)}
      />

      <main className="mx-auto w-full max-w-[1380px] px-3 py-4 sm:px-4 sm:py-6 xl:px-6">
        <div className="grid gap-6 xl:grid-cols-[280px_minmax(0,680px)_320px] xl:justify-center">
          <div className={`${sidebarOpen ? "block" : "hidden"} xl:block`}>
            <ProfileSidebar
              user={currentUser}
              onSaveProfile={updateUserProfile}
            />
          </div>

          <section className="mx-auto w-full max-w-[680px] space-y-5">
            <div className="panel overflow-hidden p-1">
              <div className="rounded-[24px] bg-gradient-to-r from-brand-700 via-brand-500 to-sky-400 p-5 text-white sm:p-6">
                <p className="text-xs uppercase tracking-[0.25em] text-white/80 sm:text-sm">
                  Your Community Hub
                </p>
                <h1 className="mt-3 text-2xl font-bold leading-tight sm:text-3xl">
                  Share updates, upload photos from your device, and keep the
                  conversation active with visible comments.
                </h1>
                <div className="mt-4 flex flex-wrap gap-2 text-xs sm:text-sm">
                  <span className="rounded-full bg-white/15 px-4 py-2">
                    Fully responsive
                  </span>
                  <span className="rounded-full bg-white/15 px-4 py-2">
                    Centered layout
                  </span>
                  <span className="rounded-full bg-white/15 px-4 py-2">
                    Profile editing
                  </span>
                </div>
              </div>
            </div>

            <StoriesBar stories={stories} />
            <ComposerCard user={currentUser} onCreatePost={createPost} />

            {loading ? (
              <div className="panel p-6 text-center text-sm text-slate-500">
                Syncing posts...
              </div>
            ) : filteredPosts.length === 0 ? (
              <div className="panel p-6 text-center">
                <p className="text-base font-semibold text-slate-800">
                  No posts found
                </p>
                <p className="mt-2 text-sm text-slate-500">
                  Try another search for names, usernames, post text, or comments.
                </p>
              </div>
            ) : (
              <div className="space-y-5">
                {filteredPosts.map((post) => (
                  <FeedPostCard
                    key={post.id}
                    post={post}
                    currentUser={currentUser}
                    onAddComment={addComment}
                    onToggleLike={toggleLike}
                  />
                ))}
              </div>
            )}
          </section>

          <div className={`${rightbarOpen ? "block" : "hidden"} xl:block`}>
            <InsightsPanel posts={posts} />
          </div>
        </div>
      </main>
    </div>
  );
}

export default HomePage;
