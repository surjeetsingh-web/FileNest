import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  FiGrid,
  FiList,
  FiDownload,
  FiShare2,
  FiTrash2,
  FiSearch,
  FiCheck,
} from "react-icons/fi";
import { api, apiUrl, getToken } from "../../lib/api";
import {
  formatBytes,
  formatRelativeTime,
  getFileIcon,
} from "../../utils/formatters";
import Card from "../../components/ui/Card";
import Badge from "../../components/ui/Badge";
export default function FilesPage() {
  const [view, setView] = useState("list");
  const [files, setFiles] = useState([]);
  const [q, setQ] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const load = async () => {
    setLoading(true);
    try {
      setFiles(
        (await api(`/files${q ? `?q=${encodeURIComponent(q)}` : ""}`)).files,
      );
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    load();
  }, []);
  const download = async (f) => {
    try {
      const res = await fetch(`${apiUrl}/files/${f.id}/download`, {
        headers: { Authorization: `Bearer ${getToken()}` },
      });
      if (!res.ok) throw new Error("Download failed");
      const blob = await res.blob();
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = f.name;
      a.click();
      URL.revokeObjectURL(a.href);
    } catch (e) {
      alert(e.message);
    }
  };
  const share = async (f) => {
    try {
      const r = await api(`/files/${f.id}/share`, {
        method: "PATCH",
        body: JSON.stringify({ shared: !f.shared }),
      });
      setFiles((p) => p.map((x) => (x.id === f.id ? r.file : x)));
      if (!f.shared) {
        const url = `${apiUrl}/files/shared/${f.id}`;
        await navigator.clipboard?.writeText(url);
        alert("Share link copied to clipboard.");
      } else alert("Sharing disabled.");
    } catch (e) {
      alert(e.message);
    }
  };
  const del = async (id) => {
    if (!confirm("Delete this file permanently?")) return;
    try {
      await api(`/files/${id}`, { method: "DELETE" });
      setFiles((p) => p.filter((f) => f.id !== id));
    } catch (e) {
      alert(e.message);
    }
  };
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold">My Files</h1>
          <p className="text-slate-500 mt-1">{files.length} items</p>
        </div>
        <div className="flex gap-2">
          <div className="relative">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && load()}
              placeholder="Search files"
              className="input-field pl-9 py-2"
            />
          </div>
          <div className="flex rounded-xl glass overflow-hidden">
            <button
              onClick={() => setView("grid")}
              className={`p-2.5 ${view === "grid" ? "bg-brand-500/10 text-brand-500" : ""}`}
            >
              <FiGrid />
            </button>
            <button
              onClick={() => setView("list")}
              className={`p-2.5 ${view === "list" ? "bg-brand-500/10 text-brand-500" : ""}`}
            >
              <FiList />
            </button>
          </div>
        </div>
      </div>
      {error && <p className="text-red-500">{error}</p>}
      {loading ? (
        <Card>Loading files…</Card>
      ) : !files.length ? (
        <Card className="text-center py-12">
          <p className="text-slate-500">
            No files yet. Upload your first file.
          </p>
        </Card>
      ) : view === "grid" ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {files.map((f) => (
            <Card key={f.id} hover className="text-center py-6">
              <span className="text-4xl">
                {getFileIcon(
                  f.mimeType?.split("/")[1] || f.name.split(".").pop(),
                )}
              </span>
              <p className="mt-3 text-sm font-medium truncate px-2">{f.name}</p>
              <p className="text-xs text-slate-500 mt-1">
                {formatBytes(f.size)}
              </p>
              <div className="mt-3 flex justify-center gap-2">
                <button onClick={() => download(f)} title="Download">
                  <FiDownload />
                </button>
                <button onClick={() => del(f.id)} title="Delete">
                  <FiTrash2 />
                </button>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="overflow-hidden !p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-700 text-left text-sm text-slate-500">
                  <th className="px-6 py-4">Name</th>
                  <th className="px-6 py-4 hidden sm:table-cell">Size</th>
                  <th className="px-6 py-4 hidden md:table-cell">Modified</th>
                  <th className="px-6 py-4 w-32">Actions</th>
                </tr>
              </thead>
              <tbody>
                {files.map((f) => (
                  <motion.tr
                    key={f.id}
                    className="border-b border-slate-100 dark:border-slate-800 last:border-0"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <span className="text-xl">
                          {getFileIcon(
                            f.mimeType?.split("/")[1] ||
                              f.name.split(".").pop(),
                          )}
                        </span>
                        <span className="font-medium text-sm truncate max-w-[220px]">
                          {f.name}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-500 hidden sm:table-cell">
                      {formatBytes(f.size)}
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-500 hidden md:table-cell">
                      {formatRelativeTime(f.updatedAt)}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        <button
                          onClick={() => download(f)}
                          className="text-slate-400 hover:text-brand-500"
                        >
                          <FiDownload />
                        </button>
                        <button
                          onClick={() => share(f)}
                          title={
                            f.shared ? "Disable sharing" : "Create share link"
                          }
                          className={`text-slate-400 hover:text-brand-500 ${f.shared ? "text-brand-500" : ""}`}
                        >
                          <FiShare2 />
                        </button>
                        <button
                          onClick={() => del(f.id)}
                          className="text-slate-400 hover:text-red-500"
                        >
                          <FiTrash2 />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}
    </div>
  );
}
