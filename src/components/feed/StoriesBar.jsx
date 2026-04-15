function StoriesBar({ stories }) {
  return (
    <div className="panel p-5">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-xl font-semibold">Stories</h3>
        <button className="text-sm font-medium text-brand-600">View all</button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stories.map((story) => (
          <div
            key={story.id}
            className="group relative h-56 overflow-hidden rounded-[24px]"
          >
            <img
              src={story.image}
              alt={story.name}
              className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/10 to-white/10" />
            <div className="absolute bottom-4 left-4">
              <div className="mb-3 h-11 w-11 rounded-2xl border-2 border-white bg-brand-500" />
              <p className="font-semibold text-white">{story.name}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default StoriesBar;

