import { motion } from "framer-motion";

export default function StatCard({
  label,
  value,
  change,
  icon: Icon,
  trend = "up",
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card p-5"
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-slate-500 dark:text-slate-400">{label}</p>
          <p className="text-2xl font-bold mt-1">{value}</p>
          {change && (
            <p
              className={`text-sm mt-1 ${
                trend === "up" ? "text-emerald-500" : "text-red-500"
              }`}
            >
              {trend === "up" ? "↑" : "↓"} {change}
            </p>
          )}
        </div>
        {Icon && (
          <div className="p-3 rounded-xl bg-brand-500/10">
            <Icon className="w-5 h-5 text-brand-500" />
          </div>
        )}
      </div>
    </motion.div>
  );
}
