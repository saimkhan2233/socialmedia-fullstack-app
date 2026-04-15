import { useEffect, useState } from "react";
import {
  addDoc,
  arrayRemove,
  arrayUnion,
  collection,
  doc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
} from "firebase/firestore";
import { seedPosts } from "../data/mockData";
import { uploadToCloudinary } from "./cloudinary";
import { db, isFirebaseConfigured } from "./firebase";

const LOCAL_POSTS_KEY = "socialwave-demo-posts";

function formatDate(dateValue) {
  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(dateValue);
}

function normalizeLocalPosts() {
  const storedPosts = localStorage.getItem(LOCAL_POSTS_KEY);
  if (storedPosts) {
    return JSON.parse(storedPosts);
  }

  localStorage.setItem(LOCAL_POSTS_KEY, JSON.stringify(seedPosts));
  return seedPosts;
}

function saveLocalPosts(posts) {
  localStorage.setItem(LOCAL_POSTS_KEY, JSON.stringify(posts));
}

function mapPostDoc(snapshot) {
  const data = snapshot.data();
  return {
    id: snapshot.id,
    author: data.author,
    content: data.content,
    image: data.image || "",
    createdAt:
      data.createdAt?.toDate?.() || data.createdAt || new Date(),
    likes: data.likes || [],
    comments: data.comments || [],
  };
}

export function usePosts(currentUser) {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isFirebaseConfigured || !db) {
      setPosts(normalizeLocalPosts());
      setLoading(false);
      return undefined;
    }

    const postsQuery = query(collection(db, "posts"), orderBy("createdAt", "desc"));
    const unsubscribe = onSnapshot(postsQuery, (snapshot) => {
      setPosts(snapshot.docs.map(mapPostDoc));
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const createPost = async ({ content, type, imageFile }) => {
    if (!currentUser) {
      return;
    }

    const uploadedImage = imageFile ? await uploadToCloudinary(imageFile) : null;
    const nextPost = {
      id: `${Date.now()}`,
      author: {
        id: currentUser.id,
        name: currentUser.name,
        username: currentUser.username,
        avatar: currentUser.avatar,
      },
      content: type === "General Update" ? content : `[${type}] ${content}`,
      image: uploadedImage?.secure_url || "",
      createdAt: new Date().toISOString(),
      likes: [],
      comments: [],
    };

    if (!isFirebaseConfigured || !db) {
      const nextPosts = [nextPost, ...normalizeLocalPosts()];
      saveLocalPosts(nextPosts);
      setPosts(nextPosts);
      return;
    }

    await addDoc(collection(db, "posts"), {
      author: nextPost.author,
      content: nextPost.content,
      image: nextPost.image,
      likes: [],
      comments: [],
      createdAt: serverTimestamp(),
    });
  };

  const addComment = async (postId, text) => {
    if (!currentUser || !text.trim()) {
      return;
    }

    const nextComment = {
      id: `${Date.now()}`,
      author: {
        id: currentUser.id,
        name: currentUser.name,
        username: currentUser.username,
        avatar: currentUser.avatar,
      },
      text: text.trim(),
      createdAt: new Date().toISOString(),
    };

    if (!isFirebaseConfigured || !db) {
      const nextPosts = normalizeLocalPosts().map((post) =>
        post.id === postId
          ? { ...post, comments: [...(post.comments || []), nextComment] }
          : post
      );
      saveLocalPosts(nextPosts);
      setPosts(nextPosts);
      return;
    }

    await updateDoc(doc(db, "posts", postId), {
      comments: arrayUnion({
        ...nextComment,
        createdAt: formatDate(new Date()),
      }),
    });
  };

  const toggleLike = async (postId, isLiked) => {
    if (!currentUser) {
      return;
    }

    if (!isFirebaseConfigured || !db) {
      const nextPosts = normalizeLocalPosts().map((post) => {
        if (post.id !== postId) {
          return post;
        }

        const nextLikes = isLiked
          ? (post.likes || []).filter((id) => id !== currentUser.id)
          : [...(post.likes || []), currentUser.id];

        return { ...post, likes: nextLikes };
      });
      saveLocalPosts(nextPosts);
      setPosts(nextPosts);
      return;
    }

    await updateDoc(doc(db, "posts", postId), {
      likes: isLiked ? arrayRemove(currentUser.id) : arrayUnion(currentUser.id),
    });
  };

  const hydratedPosts = posts.map((post) => ({
    ...post,
    createdLabel:
      typeof post.createdAt === "string"
        ? post.createdAt.includes("T")
          ? formatDate(new Date(post.createdAt))
          : post.createdAt
        : formatDate(post.createdAt),
  }));

  return {
    posts: hydratedPosts,
    loading,
    createPost,
    addComment,
    toggleLike,
  };
}
