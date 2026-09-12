import { useCallback, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiUploadCloud, FiFile, FiX, FiCheck } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import { api } from "../../lib/api";
import { formatBytes } from "../../utils/formatters";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
export default function UploadPage() {
  const [isDragging, setDragging] = useState(false);
  const [uploads, setUploads] = useState([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const nav = useNavigate();
  const add = (files) =>
    setUploads((p) => [
      ...p,
      ...Array.from(files).map((file) => ({
        file,
        progress: 0,
        status: "ready",
      })),
    ]);
  const handleDrag = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragging(e.type === "dragenter" || e.type === "dragover");
  }, []);
  const uploadAll = async () => {
    if (!uploads.length) return;
    setBusy(true);
    setError("");
    const fd = new FormData();
    uploads
      .filter((x) => x.status === "ready")
      .forEach((x) => fd.append("files", x.file));
    try {
      setUploads((p) =>
        p.map((x) => ({ ...x, status: "uploading", progress: 20 })),
      );
      await api("/files/upload", { method: "POST", body: fd });
      setUploads((p) =>
        p.map((x) => ({ ...x, status: "done", progress: 100 })),
      );
      setTimeout(() => nav("/dashboard/files"), 500);
    } catch (e) {
      setError(e.message);
      setUploads((p) => p.map((x) => ({ ...x, status: "ready", progress: 0 })));
    } finally {
      setBusy(false);
    }
  };
  return (
    <div className="space-y-8 max-w-3xl mx-auto">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold">Upload Files</h1>
        <p className="text-slate-500 mt-1">
          Drag and drop files or click to browse
        </p>
      </div>
      <motion.div
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          add(e.dataTransfer.files);
        }}
        className={`relative border-2 border-dashed rounded-2xl p-12 sm:p-16 text-center ${isDragging ? "border-brand-500 bg-brand-500/5" : "border-slate-300 dark:border-slate-600 hover:border-brand-400"}`}
      >
        <input
          type="file"
          multiple
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          onChange={(e) => add(e.target.files)}
        />
        <div className="pointer-events-none">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-brand-500/10 flex items-center justify-center">
            <FiUploadCloud className="w-8 h-8 text-brand-500" />
          </div>
          <h3 className="mt-4 text-lg font-semibold">
            {isDragging ? "Drop files here" : "Drag & drop your files"}
          </h3>
          <p className="mt-2 text-sm text-slate-500">
            or click to browse from your computer
          </p>
          <p className="mt-4 text-xs text-slate-400">
            Supports all file types · Max 5GB per file
          </p>
        </div>
      </motion.div>
      {error && <p className="text-sm text-red-500">{error}</p>}
      {uploads.length > 0 && (
        <Card>
          <h2 className="text-lg font-semibold mb-4">Upload Queue</h2>
          <div className="space-y-3">
            <AnimatePresence>
              {uploads.map((x, i) => (
                <motion.div
                  key={`${x.file.name}-${i}`}
                  className="flex items-center gap-4 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50"
                >
                  <FiFile className="w-5 h-5 text-brand-500 shrink-0" />
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between">
                      <p className="text-sm font-medium truncate">
                        {x.file.name}
                      </p>
                      <span className="text-xs text-slate-500">
                        {formatBytes(x.file.size)}
                      </span>
                    </div>
                    <div className="mt-2 h-1.5 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                      <div
                        className={`h-full ${x.status === "done" ? "bg-emerald-500" : "bg-brand-500"}`}
                        style={{ width: `${x.progress}%` }}
                      />
                    </div>
                  </div>
                  {x.status === "done" ? (
                    <FiCheck className="text-emerald-500" />
                  ) : (
                    <button
                      disabled={busy}
                      onClick={() =>
                        setUploads((p) => p.filter((_, j) => j !== i))
                      }
                    >
                      <FiX />
                    </button>
                  )}
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
          <Button disabled={busy} onClick={uploadAll} className="w-full mt-4">
            {busy ? "Uploading…" : "Upload All Files"}
          </Button>
        </Card>
      )}
    </div>
  );
}
