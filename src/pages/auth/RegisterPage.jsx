import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiMail, FiLock, FiUser } from "react-icons/fi";
import AuthLayout from "../../components/layout/AuthLayout";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";
import { useAuth } from "../../context/AuthContext";
export default function RegisterPage() {
  const { register } = useAuth();
  const nav = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirm: "",
  });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  const submit = async (e) => {
    e.preventDefault();
    setError("");
    if (form.password !== form.confirm)
      return setError("Passwords do not match");
    setBusy(true);
    try {
      await register(form.name, form.email, form.password);
      nav("/dashboard");
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  };
  return (
    <AuthLayout
      title="Create your account"
      subtitle="Start with 5GB free — no credit card required"
    >
      <form className="space-y-5" onSubmit={submit}>
        <Input
          label="Full Name"
          placeholder="Alex Morgan"
          icon={FiUser}
          value={form.name}
          onChange={set("name")}
          required
        />
        <Input
          label="Email"
          type="email"
          placeholder="you@company.com"
          icon={FiMail}
          value={form.email}
          onChange={set("email")}
          required
        />
        <Input
          label="Password"
          type="password"
          placeholder="Min. 8 characters"
          icon={FiLock}
          value={form.password}
          onChange={set("password")}
          minLength={8}
          required
        />
        <Input
          label="Confirm Password"
          type="password"
          placeholder="••••••••"
          icon={FiLock}
          value={form.confirm}
          onChange={set("confirm")}
          required
        />
        <label className="flex items-start gap-2 text-sm">
          <input type="checkbox" required className="mt-1 rounded" />
          <span className="text-slate-500">
            I agree to the Terms of Service and Privacy Policy.
          </span>
        </label>
        {error && <p className="text-sm text-red-500">{error}</p>}
        <Button disabled={busy} type="submit" className="w-full">
          {busy ? "Creating…" : "Create Account"}
        </Button>
      </form>
      <p className="mt-6 text-center text-sm text-slate-500">
        Already have an account?{" "}
        <Link to="/login" className="text-brand-500 font-medium">
          Sign in
        </Link>
      </p>
    </AuthLayout>
  );
}
