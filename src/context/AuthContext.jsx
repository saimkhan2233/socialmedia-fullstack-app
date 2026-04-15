import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
  updateProfile as firebaseUpdateProfile,
} from "firebase/auth";
import {
  auth,
  ensureSignedInProfile,
  getStoredDemoUser,
  isFirebaseConfigured,
  saveStoredDemoUser,
} from "../lib/firebase";
import { uploadToCloudinary } from "../lib/cloudinary";

const AuthContext = createContext(null);

function mapFirebaseUser(user) {
  if (!user) {
    return null;
  }

  return {
    id: user.uid,
    email: user.email ?? "",
    name: user.displayName || "New User",
    avatar: user.photoURL || "",
    username: user.displayName
      ? `@${user.displayName.toLowerCase().replace(/\s+/g, "")}`
      : "@user",
  };
}

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  useEffect(() => {
    if (!isFirebaseConfigured || !auth) {
      setCurrentUser(getStoredDemoUser());
      setAuthLoading(false);
      return undefined;
    }

    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        setCurrentUser(null);
        setAuthLoading(false);
        return;
      }

      const mappedUser = mapFirebaseUser(user);
      setCurrentUser(mappedUser);
      await ensureSignedInProfile(mappedUser);
      setAuthLoading(false);
    });

    return unsubscribe;
  }, []);

  const signUp = async ({ name, email, password, avatarFile }) => {
    if (!isFirebaseConfigured || !auth) {
      const avatar = avatarFile ? URL.createObjectURL(avatarFile) : "";
      const demoUser = {
        id: "demo-user",
        email,
        name,
        avatar,
        username: `@${name.toLowerCase().replace(/\s+/g, "")}`,
      };
      saveStoredDemoUser(demoUser);
      setCurrentUser(demoUser);
      return demoUser;
    }

    const credentials = await createUserWithEmailAndPassword(auth, email, password);
    const uploadedAvatar = avatarFile ? await uploadToCloudinary(avatarFile) : null;

    await firebaseUpdateProfile(credentials.user, {
      displayName: name,
      photoURL: uploadedAvatar?.secure_url || "",
    });

    const userRecord = {
      id: credentials.user.uid,
      email,
      name,
      avatar: uploadedAvatar?.secure_url || "",
      username: `@${name.toLowerCase().replace(/\s+/g, "")}`,
    };

    await ensureSignedInProfile(userRecord);
    setCurrentUser(userRecord);
    return userRecord;
  };

  const logIn = async ({ email, password }) => {
    if (!isFirebaseConfigured || !auth) {
      const demoUser = getStoredDemoUser();
      if (!demoUser || demoUser.email !== email) {
        throw new Error("Demo user not found. Please sign up first.");
      }

      setCurrentUser(demoUser);
      return demoUser;
    }

    const credentials = await signInWithEmailAndPassword(auth, email, password);
    const mappedUser = mapFirebaseUser(credentials.user);
    setCurrentUser(mappedUser);
    await ensureSignedInProfile(mappedUser);
    return mappedUser;
  };

  const updateUserProfile = async ({ name, avatarFile }) => {
    if (!currentUser) {
      return null;
    }

    const nextAvatar = avatarFile ? await uploadToCloudinary(avatarFile) : null;
    const updatedUser = {
      ...currentUser,
      name,
      username: `@${name.toLowerCase().replace(/\s+/g, "")}`,
      avatar: nextAvatar?.secure_url || currentUser.avatar,
    };

    if (!isFirebaseConfigured || !auth?.currentUser) {
      saveStoredDemoUser(updatedUser);
      setCurrentUser(updatedUser);
      return updatedUser;
    }

    await firebaseUpdateProfile(auth.currentUser, {
      displayName: updatedUser.name,
      photoURL: updatedUser.avatar,
    });

    await ensureSignedInProfile(updatedUser);
    setCurrentUser(updatedUser);
    return updatedUser;
  };

  const logOut = async () => {
    if (!isFirebaseConfigured || !auth) {
      setCurrentUser(null);
      return;
    }

    await firebaseSignOut(auth);
  };

  const value = useMemo(
    () => ({
      currentUser,
      authLoading,
      signUp,
      logIn,
      logOut,
      updateUserProfile,
    }),
    [currentUser, authLoading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within AuthProvider.");
  }

  return context;
}

