import { useEffect, useState } from "react";
import { FiCheckCircle, FiAlertTriangle } from "react-icons/fi";
import Badge from "../../components/ui/Badge";
import ProgressBar from "../../components/ui/ProgressBar";
import { api } from "../../lib/api";
export default function SystemHealthPage() {
  const [h, setH] = useState(null);
  const [e, setE] = useState("");
  useEffect(() => {
    api("/health")
      .then(setH)
      .catch((x) => setE(x.message));
  }, []);
  if (e) return <p className="text-red-400">{e}</p>;
  if (!h) return <div>Checking system health…</div>;
  const ok = h.status === "healthy";
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold">System Health</h1>
        <p className="text-slate-400 mt-1">
          Live API and database health check
        </p>
      </div>
      <div className="glass-card p-6 bg-slate-900/60 border-slate-800">
        <div className="flex items-center gap-4">
          <div className="p-3 rounded-xl bg-emerald-500/10">
            {ok ? (
              <FiCheckCircle className="text-emerald-400 w-6 h-6" />
            ) : (
              <FiAlertTriangle className="text-amber-400 w-6 h-6" />
            )}
          </div>
          <div>
            <h2 className="font-semibold">API Service</h2>
            <p className="text-sm text-slate-400">
              Node {h.node} · uptime {Math.round(h.uptime)}s
            </p>
          </div>
          <Badge variant={ok ? "success" : "default"} className="ml-auto">
            {h.status}
          </Badge>
        </div>
        <div className="mt-6">
          <div className="flex justify-between text-xs text-slate-500 mb-1">
            <span>Database connectivity</span>
            <span>{h.database}</span>
          </div>
          <ProgressBar
            value={h.database === "up" ? 100 : 20}
            color={h.database === "up" ? "emerald" : "amber"}
          />
        </div>
      </div>
    </div>
  );
}
