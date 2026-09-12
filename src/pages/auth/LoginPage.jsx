import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiMail, FiLock } from "react-icons/fi";
import AuthLayout from "../../components/layout/AuthLayout";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";
import { useAuth } from "../../context/AuthContext";
export default function LoginPage() {
  const { login } = useAuth();
  const nav = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      const u = await login(email, password);
      nav(u.role === "ADMIN" ? "/admin" : "/dashboard");
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  };
  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Sign in to access your FileNest dashboard"
    >
      <form className="space-y-5" onSubmit={submit}>
        <Input
          label="Email"
          type="email"
          placeholder="you@company.com"
          icon={FiMail}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <Input
          label="Password"
          type="password"
          placeholder="••••••••"
          icon={FiLock}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <div className="flex items-center justify-between text-sm">
          <label className="flex items-center gap-2">
            <input type="checkbox" className="rounded" />
            Remember me
          </label>
          <Link to="/forgot-password" className="text-brand-500 font-medium">
            Forgot password?
          </Link>
        </div>
        {error && <p className="text-sm text-red-500">{error}</p>}
        <Button disabled={busy} type="submit" className="w-full">
          {busy ? "Signing in…" : "Sign In"}
        </Button>
      </form>
      <p className="mt-6 text-center text-sm text-slate-500">
        Don't have an account?{" "}
        <Link to="/register" className="text-brand-500 font-medium">
          Create one
        </Link>
      </p>
      <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700 text-xs text-center text-slate-400">
        Admin seed: admin@filenest.local / Admin@12345
      </div>
    </AuthLayout>
  );
}
