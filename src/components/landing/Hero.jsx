import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FiArrowRight, FiPlay } from "react-icons/fi";
import Button from "../ui/Button";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden">
      <div className="absolute inset-0 mesh-bg" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm font-medium mb-6"
            >
              <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
              Now serving 12 global regions
            </motion.div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight">
              Store smarter.{" "}
              <span className="gradient-text">Share faster.</span>
            </h1>

            <p className="mt-6 text-lg sm:text-xl text-slate-600 dark:text-slate-400 max-w-lg">
              FileNest is a distributed file storage platform built for teams
              who demand speed, security, and seamless collaboration across
              every device.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/register">
                <Button size="lg" icon={FiArrowRight}>
                  Start Free — 5GB
                </Button>
              </Link>
              <Button variant="secondary" size="lg" icon={FiPlay}>
                Watch Demo
              </Button>
            </div>

            <div className="mt-12 flex items-center gap-8">
              {[
                { value: "12K+", label: "Active Users" },
                { value: "847TB", label: "Stored Data" },
                { value: "99.99%", label: "Uptime SLA" },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="text-2xl font-bold gradient-text">
                    {stat.value}
                  </p>
                  <p className="text-sm text-slate-500">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Hero visual */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="relative"
          >
            <div className="glass-card p-6 shadow-glow">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-amber-400" />
                <div className="w-3 h-3 rounded-full bg-emerald-400" />
              </div>
              <div className="space-y-3">
                {[
                  {
                    name: "Project Assets",
                    size: "2.4 GB",
                    icon: "📁",
                    progress: 78,
                  },
                  {
                    name: "Design System.pdf",
                    size: "12.8 MB",
                    icon: "📄",
                    progress: 100,
                  },
                  {
                    name: "Team Video.mp4",
                    size: "890 MB",
                    icon: "🎬",
                    progress: 45,
                  },
                ].map((file, i) => (
                  <motion.div
                    key={file.name}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + i * 0.15 }}
                    className="flex items-center gap-4 p-3 rounded-xl bg-white/50 dark:bg-slate-800/50"
                  >
                    <span className="text-2xl">{file.icon}</span>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm truncate">
                        {file.name}
                      </p>
                      <p className="text-xs text-slate-500">{file.size}</p>
                      <div className="mt-1.5 h-1 rounded-full bg-slate-200 dark:bg-slate-700">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-brand-500 to-purple-500"
                          style={{ width: `${file.progress}%` }}
                        />
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -top-4 -right-4 glass-card px-4 py-2 text-sm font-medium shadow-lg"
            >
              🔒 Encrypted
            </motion.div>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 5, repeat: Infinity }}
              className="absolute -bottom-4 -left-4 glass-card px-4 py-2 text-sm font-medium shadow-lg"
            >
              ⚡ Synced across 3 regions
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
