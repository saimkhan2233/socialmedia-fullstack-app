import { useMemo, useState } from "react";
import { contacts, trendingTopics } from "../../data/mockData";

function TrendingTopicsPanel() {
  const [followedTopics, setFollowedTopics] = useState([]);

  const toggleTopic = (topic) => {
    setFollowedTopics((currentTopics) =>
      currentTopics.includes(topic)
        ? currentTopics.filter((item) => item !== topic)
        : [...currentTopics, topic]
    );
  };

  return (
    <div className="panel p-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
            Live Now
          </p>
          <h3 className="mt-2 text-xl font-semibold">Trending topics</h3>
        </div>
        <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
          {14 + followedTopics.length} active
        </span>
      </div>

      <div className="mt-5 space-y-3">
        {trendingTopics.map((topic) => {
          const isFollowed = followedTopics.includes(topic);
          return (
            <button
              key={topic}
              onClick={() => toggleTopic(topic)}
              className={`flex w-full items-center justify-between rounded-2xl px-4 py-3 text-sm font-medium transition ${
                isFollowed
                  ? "bg-brand-50 text-brand-700"
                  : "bg-slate-50 text-slate-700 hover:bg-slate-100"
              }`}
            >
              <span>{topic}</span>
              <span className="text-xs">
                {isFollowed ? "Following" : "Follow"}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function ContactsPanel() {
  const [showOnlineOnly, setShowOnlineOnly] = useState(false);
  const visibleContacts = useMemo(() => {
    if (!showOnlineOnly) {
      return contacts;
    }

    return contacts.filter(
      (contact) => contact.status.toLowerCase() === "online"
    );
  }, [showOnlineOnly]);

  return (
    <div className="panel p-5">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-semibold">Contacts</h3>
        <button
          onClick={() => setShowOnlineOnly((current) => !current)}
          className="text-sm font-medium text-brand-600"
        >
          {showOnlineOnly ? "Show all" : "Online only"}
        </button>
      </div>

      <div className="mt-4 space-y-4">
        {visibleContacts.map((contact) => (
          <div key={contact.id} className="flex items-center gap-3">
            <div className="relative">
              <img
                src={contact.avatar}
                alt={contact.name}
                className="h-12 w-12 rounded-2xl object-cover"
              />
              <span className="absolute bottom-0 right-0 h-3.5 w-3.5 rounded-full border-2 border-white bg-emerald-500" />
            </div>
            <div>
              <p className="font-medium">{contact.name}</p>
              <p className="text-sm text-slate-500">{contact.status}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function StoragePanel() {
  return (
    <div className="panel overflow-hidden">
      <div className="bg-slate-900 p-5 text-white">
        <p className="text-sm text-slate-300">Storage pipeline</p>
        <h3 className="mt-2 text-2xl font-semibold">
          Firebase + Cloudinary ready
        </h3>
        <p className="mt-3 text-sm leading-6 text-slate-300">
          Authentication, posts, comments, and image upload hooks are already
          structured so you can connect your backend services next.
        </p>
      </div>
    </div>
  );
}

function RightPanel() {
  return (
    <aside className="space-y-6">
      <TrendingTopicsPanel />
      <ContactsPanel />
      <StoragePanel />
    </aside>
  );
}

export default RightPanel;

