import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FiUploadCloud, FiFolder, FiShare2, FiClock } from "react-icons/fi";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { api } from "../../lib/api";
import {
  formatBytes,
  formatRelativeTime,
  getFileIcon,
} from "../../utils/formatters";
import Card from "../../components/ui/Card";
import ProgressBar from "../../components/ui/ProgressBar";
import Button from "../../components/ui/Button";
const cells = ["#6366f1", "#a855f7", "#3b82f6", "#64748b"];
export default function DashboardPage() {
  const [d, setD] = useState(null);
  const [error, setError] = useState("");
  useEffect(() => {
    api("/dashboard")
      .then(setD)
      .catch((e) => setError(e.message));
  }, []);
  if (error) return <p className="text-red-500">{error}</p>;
  if (!d) return <div>Loading dashboard…</div>;
  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-2xl sm:text-3xl font-bold">
          Welcome back, {d.user.name.split(" ")[0]} 👋
        </h1>
        <p className="text-slate-500 mt-1">
          Here's what's happening with your storage today.
        </p>
      </motion.div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          {
            label: "Upload Files",
            icon: FiUploadCloud,
            path: "/dashboard/upload",
          },
          { label: "My Files", icon: FiFolder, path: "/dashboard/files" },
          { label: "Shared", icon: FiShare2, path: "/dashboard/files" },
          { label: "Recent", icon: FiClock, path: "/dashboard/files" },
        ].map((a) => (
          <Link key={a.label} to={a.path}>
            <Card hover className="text-center py-5">
              <a.icon className="w-6 h-6 mx-auto text-brand-500" />
              <p className="mt-2 text-sm font-medium">{a.label}</p>
            </Card>
          </Link>
        ))}
      </div>
      <div className="grid lg:grid-cols-3 gap-6">
        <Card>
          <h2 className="text-lg font-semibold mb-4">Storage Usage</h2>
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie
                data={d.storageBreakdown}
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={75}
                paddingAngle={3}
                dataKey="value"
              >
                {d.storageBreakdown.map((x, i) => (
                  <Cell key={x.name} fill={cells[i % cells.length]} />
                ))}
              </Pie>
              <Tooltip
                formatter={(v) => [`${Number(v).toFixed(2)} GB`, "Used"]}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="text-center mb-4">
            <p className="text-2xl font-bold">{formatBytes(d.storageUsed)}</p>
            <p className="text-sm text-slate-500">
              of {formatBytes(d.storageTotal)} used
            </p>
          </div>
          <ProgressBar
            value={d.usedPercent}
            showLabel
            color={d.usedPercent > 80 ? "amber" : "brand"}
          />
          <div className="mt-4 space-y-2">
            {d.storageBreakdown.map((x) => (
              <div key={x.name} className="flex justify-between text-sm">
                <span className="text-slate-500">{x.name}</span>
                <span className="font-medium">{x.value.toFixed(2)} GB</span>
              </div>
            ))}
          </div>
        </Card>
        <Card className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold">Recent Files</h2>
            <Link to="/dashboard/files">
              <Button variant="ghost" size="sm">
                View All
              </Button>
            </Link>
          </div>
          <div className="space-y-2">
            {d.recentFiles.map((f) => (
              <div
                key={f.id}
                className="flex items-center gap-4 p-3 rounded-xl hover:bg-slate-100/50 dark:hover:bg-slate-800/50"
              >
                <span className="text-2xl">
                  {getFileIcon(f.mimeType?.split("/")[1] || "file")}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm truncate">{f.name}</p>
                  <p className="text-xs text-slate-500">
                    {formatBytes(f.size)} · {formatRelativeTime(f.updatedAt)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
