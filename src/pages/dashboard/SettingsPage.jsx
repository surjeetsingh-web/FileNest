import { useState } from "react";
import { FiUser, FiBell, FiShield, FiCreditCard } from "react-icons/fi";
import { useAuth } from "../../context/AuthContext";
import { api } from "../../lib/api";
import Card from "../../components/ui/Card";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";
import Avatar from "../../components/ui/Avatar";
import Badge from "../../components/ui/Badge";
const sections = [
  ["Profile", FiUser],
  ["Notifications", FiBell],
  ["Security", FiShield],
  ["Billing", FiCreditCard],
];
export default function SettingsPage() {
  const { user, setUser } = useAuth();
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [pw, setPw] = useState("");
  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");
  const save = async (e) => {
    e.preventDefault();
    setMsg("");
    setError("");
    try {
      const r = await api("/users/me", {
        method: "PATCH",
        body: JSON.stringify({ name, email, password: pw || undefined }),
      });
      setUser(r.user);
      setPw("");
      setMsg("Changes saved successfully.");
    } catch (e) {
      setError(e.message);
    }
  };
  return (
    <div className="space-y-8 max-w-3xl">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold">Settings</h1>
        <p className="text-slate-500 mt-1">Manage your account preferences</p>
      </div>
      <div className="flex flex-wrap gap-2">
        {sections.map(([label, Icon]) => (
          <button
            key={label}
            className="flex items-center gap-2 px-4 py-2 rounded-xl glass text-sm font-medium"
          >
            <Icon className="w-4 h-4" />
            {label}
          </button>
        ))}
      </div>
      <Card>
        <div className="flex items-center gap-4 mb-6">
          <Avatar name={user.name} size="xl" />
          <div>
            <h2 className="text-lg font-semibold">{user.name}</h2>
            <p className="text-sm text-slate-500">{user.email}</p>
            <Badge variant="brand" className="mt-2">
              {user.plan} Plan
            </Badge>
          </div>
        </div>
        <form className="space-y-5" onSubmit={save}>
          <div className="grid sm:grid-cols-2 gap-5">
            <Input
              label="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <Input
              label="Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <Input
            label="New Password"
            type="password"
            value={pw}
            onChange={(e) => setPw(e.target.value)}
            placeholder="Leave blank to keep current password"
          />
          {msg && <p className="text-sm text-emerald-500">{msg}</p>}
          {error && <p className="text-sm text-red-500">{error}</p>}
          <Button>Save Changes</Button>
        </form>
      </Card>
      <Card>
        <h2 className="text-lg font-semibold mb-4">Notification Preferences</h2>
        {[
          "Email me when someone shares a file with me",
          "Notify me about storage usage alerts",
          "Send weekly activity digest",
          "Product updates and announcements",
        ].map((x) => (
          <label key={x} className="flex items-center gap-3 mb-4 text-sm">
            <input type="checkbox" defaultChecked className="rounded" />
            {x}
          </label>
        ))}
      </Card>
    </div>
  );
}
