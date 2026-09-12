import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FiSearch, FiTrash2 } from "react-icons/fi";
import { api } from "../../lib/api";
import Badge from "../../components/ui/Badge";
import Avatar from "../../components/ui/Avatar";
export default function UserManagementPage() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");
  const load = async () => {
  try {
    setError('');

    const response = await api('/admin/users');

    setUsers(response.users || []);
  } catch (error) {
    console.error('Failed to load users:', error);
    setError(error.message || 'Failed to load users');
  }
};
  useEffect(() => {
  load();
}, []);
  const update = async (id, plan) => {
    try {
      await api(`/admin/users/${id}`, {
        method: "PATCH",
        body: JSON.stringify({ plan }),
      });
      load();
    } catch (e) {
      alert(e.message);
    }
  };
  const del = async (id) => {
    if (!confirm("Delete this user and their files?")) return;
    try {
      await api(`/admin/users/${id}`, { method: "DELETE" });
      setUsers((p) => p.filter((u) => u.id !== id));
    } catch (e) {
      alert(e.message);
    }
  };
  const filtered = users.filter((u) =>
    `${u.name} ${u.email}`.toLowerCase().includes(search.toLowerCase()),
  );
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold">User Management</h1>
        <p className="text-slate-400 mt-1">{users.length} total users</p>
      </div>
      <div className="relative">
        <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search users…"
          className="w-full pl-12 pr-4 py-3 rounded-xl bg-slate-900/60 border border-slate-800 text-sm"
        />
      </div>
      {error && <p className="text-red-400">{error}</p>}
      <div className="glass-card bg-slate-900/60 border-slate-800 overflow-hidden !p-0">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-800 text-left text-sm text-slate-400">
                <th className="px-6 py-4">User</th>
                <th className="px-6 py-4">Plan</th>
                <th className="px-6 py-4">Storage</th>
                <th className="px-6 py-4">Joined</th>
                <th className="px-6 py-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((u) => (
                <motion.tr
                  key={u.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="border-b border-slate-800/50"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <Avatar name={u.name} size="sm" />
                      <div>
                        <p className="font-medium text-sm">{u.name}</p>
                        <p className="text-xs text-slate-500">{u.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <select
                      value={u.plan}
                      onChange={(e) => update(u.id, e.target.value)}
                      className="bg-slate-800 rounded-lg px-2 py-1 text-sm"
                    >
                      <option>FREE</option>
                      <option>PRO</option>
                      <option>BUSINESS</option>
                      <option>ENTERPRISE</option>
                    </select>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-400">
                    {(u.storage / 1024 ** 3).toFixed(2)} GB
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-400">
                    {new Date(u.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4">
                    <button
                      onClick={() => del(u.id)}
                      className="text-slate-400 hover:text-red-400"
                    >
                      <FiTrash2 />
                    </button>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
