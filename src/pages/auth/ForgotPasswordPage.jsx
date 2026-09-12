import { useState } from "react";
import { Link } from "react-router-dom";
import { FiMail, FiArrowLeft } from "react-icons/fi";
import AuthLayout from "../../components/layout/AuthLayout";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";
import { api } from "../../lib/api";
export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");
  const submit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const r = await api("/auth/forgot-password", {
        method: "POST",
        body: JSON.stringify({ email }),
      });
      setMsg(r.message);
    } catch (e) {
      setError(e.message);
    }
  };
  return (
    <AuthLayout
      title="Reset your password"
      subtitle="Enter your email and we'll generate a reset link"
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
        {msg && <p className="text-sm text-emerald-500">{msg}</p>}
        {error && <p className="text-sm text-red-500">{error}</p>}
        <Button type="submit" className="w-full">
          Send Reset Link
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
