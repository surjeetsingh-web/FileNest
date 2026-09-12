import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FiUsers, FiHardDrive, FiDollarSign, FiFileText } from "react-icons/fi";
import StatCard from "../../components/ui/StatCard";
import { api } from "../../lib/api";
export default function AdminDashboardPage() {
  const [d, setD] = useState(null);
  const [e, setE] = useState("");
  useEffect(() => {
    api("/admin/stats")
      .then(setD)
      .catch((x) => setE(x.message));
  }, []);
  if (e) return <p className="text-red-400">{e}</p>;
  if (!d) return <div>Loading analytics…</div>;
  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-2xl sm:text-3xl font-bold">Platform Analytics</h1>
        <p className="text-slate-400 mt-1">Live metrics from the database</p>
      </motion.div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Total Users"
          value={d.totalUsers.toLocaleString()}
          icon={FiUsers}
        />
        <StatCard
          label="Files"
          value={d.totalFiles.toLocaleString()}
          icon={FiFileText}
        />
        <StatCard
          label="Total Storage"
          value={`${d.totalStorage.toFixed(2)} GB`}
          icon={FiHardDrive}
        />
        <StatCard
          label="Monthly Revenue"
          value={`$${d.revenue.toLocaleString()}`}
          icon={FiDollarSign}
        />
      </div>
      <div className="glass-card p-6 bg-slate-900/60 border-slate-800">
        <h2 className="text-lg font-semibold mb-4">Database-backed summary</h2>
        <div className="grid sm:grid-cols-3 gap-4 text-center">
          <div className="p-5 rounded-xl bg-emerald-500/10">
            <p className="text-3xl font-bold text-emerald-400">{d.uptime}%</p>
            <p className="text-sm text-slate-400">Reported uptime</p>
          </div>
          <div className="p-5 rounded-xl bg-brand-500/10">
            <p className="text-3xl font-bold text-brand-400">{d.totalUsers}</p>
            <p className="text-sm text-slate-400">Registered users</p>
          </div>
          <div className="p-5 rounded-xl bg-purple-500/10">
            <p className="text-3xl font-bold text-purple-400">{d.totalFiles}</p>
            <p className="text-sm text-slate-400">Stored files</p>
          </div>
        </div>
      </div>
    </div>
  );
}
