import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { useToastStore } from "../store/toastStore";
import { useUserStore } from "../store/userStore";

function Login() {
  const { isAuthenticated, login } = useAuth();
  const navigate = useNavigate();
  const showToast = useToastStore((state) => state.showToast);
  const updateUser = useUserStore((state) => state.updateUser);

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  // Already logged in? Skip the login page.
  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  function validate() {
    const newErrors = {};
    if (!username.trim()) newErrors.username = "Enter your username.";
    if (!password) newErrors.password = "Enter your password.";
    return newErrors;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const newErrors = validate();
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    setSubmitting(true);
    const result = await login(username.trim(), password);
    setSubmitting(false);

    if (result.success) {
      updateUser({ name: username.trim() }); // show the real username in the navbar
      showToast("Welcome back!");
      navigate("/dashboard");
    } else {
      setErrors({ form: result.message });
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-4 text-slate-100">
      <form
        onSubmit={handleSubmit}
        noValidate
        className="w-full max-w-sm space-y-4 rounded-xl border border-slate-800 bg-slate-900 p-8"
      >
        <h1 className="text-2xl font-bold text-indigo-400">MASTER-TECH LMS</h1>
        <p className="text-sm text-slate-400">Sign in with your Django account</p>

        {errors.form && (
          <p className="rounded bg-red-500/10 p-3 text-sm text-red-400" role="alert">
            {errors.form}
          </p>
        )}

        <div>
          <label htmlFor="username" className="mb-1 block text-sm text-slate-300">
            Username
          </label>
          <input
            id="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            autoComplete="username"
            className="w-full rounded border border-slate-700 bg-slate-800 px-3 py-2 outline-none focus:border-indigo-500"
          />
          {errors.username && <p className="mt-1 text-sm text-red-400">{errors.username}</p>}
        </div>

        <div>
          <label htmlFor="password" className="mb-1 block text-sm text-slate-300">
            Password
          </label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
            className="w-full rounded border border-slate-700 bg-slate-800 px-3 py-2 outline-none focus:border-indigo-500"
          />
          {errors.password && <p className="mt-1 text-sm text-red-400">{errors.password}</p>}
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full rounded bg-indigo-600 py-2 font-semibold text-white transition hover:bg-indigo-500 disabled:opacity-60"
        >
          {submitting ? "Signing in..." : "Sign In"}
        </button>
      </form>
    </main>
  );
}

export default Login;