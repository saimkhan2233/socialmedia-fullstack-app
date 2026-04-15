import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { isCloudinaryConfigured, isFirebaseConfigured } from "../lib/firebase";

function AuthPage({ mode }) {
  const navigate = useNavigate();
  const { logIn, signUp } = useAuth();
  const isSignup = mode === "signup";
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    avatarFile: null,
  });
  const [preview, setPreview] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (event) => {
    const { name, value, files } = event.target;

    if (name === "avatarFile") {
      const file = files?.[0] ?? null;
      setFormData((current) => ({ ...current, avatarFile: file }));
      setPreview(file ? URL.createObjectURL(file) : "");
      return;
    }

    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setError("");

    try {
      if (isSignup) {
        await signUp(formData);
      } else {
        await logIn(formData);
      }

      navigate("/");
    } catch (submitError) {
      setError(submitError.message || "Something went wrong.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-8">
      <div className="grid w-full max-w-6xl gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <section className="panel overflow-hidden p-1">
          <div className="h-full rounded-[28px] bg-gradient-to-br from-brand-800 via-brand-600 to-sky-400 p-8 text-white md:p-10">
            <p className="text-sm uppercase tracking-[0.3em] text-white/80">
              SocialWave
            </p>
            <h1 className="mt-4 max-w-lg text-4xl font-bold leading-tight md:text-5xl">
              A centered, mobile-ready social network built for real community.
            </h1>
            <p className="mt-5 max-w-xl text-sm leading-7 text-white/85 md:text-base">
              Create your own profile, upload a profile image, post photos from
              your device, and talk with others through shared comments.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              <div className="rounded-3xl bg-white/10 p-4 backdrop-blur">
                <p className="text-2xl font-bold">Responsive</p>
                <p className="mt-2 text-sm text-white/80">
                  Optimized for phones, tablets, and desktop.
                </p>
              </div>
              <div className="rounded-3xl bg-white/10 p-4 backdrop-blur">
                <p className="text-2xl font-bold">Profiles</p>
                <p className="mt-2 text-sm text-white/80">
                  Let users choose names and profile photos.
                </p>
              </div>
              <div className="rounded-3xl bg-white/10 p-4 backdrop-blur">
                <p className="text-2xl font-bold">Shared Feed</p>
                <p className="mt-2 text-sm text-white/80">
                  Posts and comments sync through Firebase when configured.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="panel p-6 md:p-8">
          <div className="mb-6">
            <h2 className="text-3xl font-bold text-slate-900">
              {isSignup ? "Create account" : "Welcome back"}
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              {isSignup
                ? "Start with your own name and profile image."
                : "Log in to manage your profile, posts, and comments."}
            </p>
          </div>

          <form className="space-y-4" onSubmit={handleSubmit}>
            {isSignup && (
              <label className="block">
                <span className="mb-2 block text-sm font-medium text-slate-700">
                  Full name
                </span>
                <input
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-brand-300 focus:bg-white focus:ring-4 focus:ring-brand-100"
                  placeholder="Your display name"
                />
              </label>
            )}

            <label className="block">
              <span className="mb-2 block text-sm font-medium text-slate-700">
                Email
              </span>
              <input
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-brand-300 focus:bg-white focus:ring-4 focus:ring-brand-100"
                placeholder="name@example.com"
              />
            </label>

            <label className="block">
              <span className="mb-2 block text-sm font-medium text-slate-700">
                Password
              </span>
              <input
                name="password"
                type="password"
                value={formData.password}
                onChange={handleChange}
                required
                minLength={6}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-brand-300 focus:bg-white focus:ring-4 focus:ring-brand-100"
                placeholder="At least 6 characters"
              />
            </label>

            {isSignup && (
              <label className="block">
                <span className="mb-2 block text-sm font-medium text-slate-700">
                  Profile picture
                </span>
                <div className="flex flex-col gap-4 rounded-3xl border border-dashed border-slate-300 bg-slate-50 p-4 sm:flex-row sm:items-center">
                  <div className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-3xl bg-white">
                    {preview ? (
                      <img
                        src={preview}
                        alt="Preview"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <span className="text-xs font-semibold text-slate-400">
                        Preview
                      </span>
                    )}
                  </div>
                  <input
                    name="avatarFile"
                    type="file"
                    accept="image/*"
                    onChange={handleChange}
                    className="block w-full text-sm text-slate-500 file:mr-4 file:rounded-2xl file:border-0 file:bg-brand-600 file:px-4 file:py-2.5 file:font-semibold file:text-white hover:file:bg-brand-700"
                  />
                </div>
              </label>
            )}

            {error && (
              <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-2xl bg-brand-600 px-5 py-3 font-semibold text-white transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:bg-slate-300"
            >
              {submitting
                ? "Please wait..."
                : isSignup
                  ? "Create account"
                  : "Log in"}
            </button>
          </form>

          <div className="mt-6 rounded-3xl bg-slate-50 p-4 text-sm text-slate-600">
            <p>
              Firebase configured:{" "}
              <span className="font-semibold text-slate-900">
                {isFirebaseConfigured ? "Yes" : "Demo mode"}
              </span>
            </p>
            <p className="mt-1">
              Cloudinary configured:{" "}
              <span className="font-semibold text-slate-900">
                {isCloudinaryConfigured ? "Yes" : "Needed for real uploads"}
              </span>
            </p>
          </div>

          <p className="mt-6 text-sm text-slate-500">
            {isSignup ? "Already have an account?" : "Need an account?"}{" "}
            <Link
              to={isSignup ? "/login" : "/signup"}
              className="font-semibold text-brand-600"
            >
              {isSignup ? "Log in" : "Sign up"}
            </Link>
          </p>
        </section>
      </div>
    </div>
  );
}

export default AuthPage;

