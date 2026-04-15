export const stories = [
  {
    id: 1,
    name: "Noor",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 2,
    name: "Hamza",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 3,
    name: "Maya",
    image:
      "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 4,
    name: "Rayan",
    image:
      "https://images.unsplash.com/photo-1504593811423-6dd665756598?auto=format&fit=crop&w=600&q=80",
  },
];

export const posts = [
  {
    id: 1,
    author: {
      name: "Ayesha Tariq",
      handle: "@ayesha.designs",
      avatar:
        "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80",
    },
    time: "2h ago",
    content:
      "Wrapped up the first concept for our new social campaign today. I wanted the experience to feel lighter, friendlier, and more human than the usual feed layout.",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80",
    stats: {
      likes: 128,
      comments: 24,
      shares: 10,
    },
  },
  {
    id: 2,
    author: {
      name: "Usman Arif",
      handle: "@usman.codes",
      avatar:
        "https://images.unsplash.com/photo-1502685104226-ee32379fefbe?auto=format&fit=crop&w=300&q=80",
    },
    time: "4h ago",
    content:
      "Testing a Firebase + Cloudinary setup for instant photo posting. This kind of developer experience can make a social app feel so much faster to ship.",
    image: null,
    stats: {
      likes: 84,
      comments: 12,
      shares: 7,
    },
  },
  {
    id: 3,
    author: {
      name: "Hira Khan",
      handle: "@hirawrites",
      avatar:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=300&q=80",
    },
    time: "Yesterday",
    content:
      "A social platform needs more than posts. The best ones make people feel seen, connected, and welcome the moment they land.",
    image:
      "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1200&q=80",
    stats: {
      likes: 232,
      comments: 41,
      shares: 19,
    },
  },
];

export const trendingTopics = [
  "#ProductLaunch",
  "#TailwindCSS",
  "#FirebaseTips",
  "#CreatorEconomy",
];

export const contacts = [
  {
    id: 1,
    name: "Ali",
    status: "Online",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80",
  },
  {
    id: 2,
    name: "Sara",
    status: "In a meeting",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80",
  },
  {
    id: 3,
    name: "Bilal",
    status: "Reviewing designs",
    avatar:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=300&q=80",
  },
];

export const seedPosts = posts.map((post) => ({
  id: `${post.id}`,
  author: {
    id: `${post.id}`,
    name: post.author.name,
    username: post.author.handle,
    avatar: post.author.avatar,
  },
  content: post.content,
  image: post.image || "",
  createdAt: post.time,
  likes: Array.from(
    { length: Math.min(post.stats.likes, 6) },
    (_, index) => `seed-like-${post.id}-${index}`
  ),
  comments: [
    {
      id: `seed-comment-${post.id}`,
      author: {
        id: `commenter-${post.id}`,
        name: "Community Member",
        username: "@community",
        avatar:
          "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80",
      },
      text: "Love this direction. The layout feels clean and welcoming.",
      createdAt: post.time,
    },
  ],
}));
