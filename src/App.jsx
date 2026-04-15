import { Navigate, Route, Routes } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import AuthPage from "./pages/AuthPage";
import HomePage from "./pages/HomePage";

function ProtectedRoute({ children }) {
  const { currentUser, authLoading } = useAuth();

  if (authLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center px-4">
        <div className="panel w-full max-w-md p-8 text-center">
          <div className="mx-auto h-12 w-12 animate-pulse rounded-2xl bg-brand-100" />
          <p className="mt-4 text-sm text-slate-500">Loading your workspace...</p>
        </div>
      </div>
    );
  }

  return currentUser ? children : <Navigate to="/login" replace />;
}

function PublicRoute({ mode }) {
  const { currentUser, authLoading } = useAuth();

  if (authLoading) {
    return null;
  }

  return currentUser ? <Navigate to="/" replace /> : <AuthPage mode={mode} />;
}

function App() {
  return (
    <Routes>
      <Route path="/login" element={<PublicRoute mode="login" />} />
      <Route path="/signup" element={<PublicRoute mode="signup" />} />
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <HomePage />
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
