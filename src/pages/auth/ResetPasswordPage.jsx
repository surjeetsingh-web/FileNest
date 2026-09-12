import { useState } from "react";
import { Link, useSearchParams, useNavigate } from "react-router-dom";
import { FiLock, FiArrowLeft } from "react-icons/fi";
import AuthLayout from "../../components/layout/AuthLayout";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";
import { api } from "../../lib/api";

export default function ResetPasswordPage() {
  const [params] = useSearchParams();
  const nav = useNavigate();
  const token = params.get("token") || "";
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    if (!token)
      return setError("Reset token is missing. Request a new reset link.");
    if (password !== confirm) return setError("Passwords do not match");
    setBusy(true);
    try {
      const r = await api("/auth/reset-password", {
        method: "POST",
        body: JSON.stringify({ token, password }),
      });
      setMessage(r.message);
      setTimeout(() => nav("/login"), 1000);
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  };
  return (
    <AuthLayout
      title="Set a new password"
      subtitle="Choose a new password for your FileNest account"
    >
      <form className="space-y-5" onSubmit={submit}>
        <Input
          label="New Password"
          type="password"
          icon={FiLock}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          minLength={8}
          required
          placeholder="Min. 8 characters"
        />
        <Input
          label="Confirm Password"
          type="password"
          icon={FiLock}
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
          required
          placeholder="Repeat your password"
        />
        {message && <p className="text-sm text-emerald-500">{message}</p>}
        {error && <p className="text-sm text-red-500">{error}</p>}
        <Button disabled={busy} type="submit" className="w-full">
          {busy ? "Saving…" : "Reset Password"}
        </Button>
      </form>
      <Link
        to="/login"
        className="mt-6 flex items-center justify-center gap-2 text-sm text-brand-500 font-medium"
      >
        <FiArrowLeft />
        Back to sign in
      </Link>
    </AuthLayout>
  );
}
