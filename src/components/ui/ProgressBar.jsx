import { cn } from "../../utils/formatters";

export default function ProgressBar({
  value,
  max = 100,
  className,
  showLabel = false,
  color = "brand",
}) {
  const percent = Math.min(100, Math.round((value / max) * 100));

  const colorClasses = {
    brand: "bg-gradient-to-r from-brand-600 to-brand-400",
    emerald: "bg-gradient-to-r from-emerald-600 to-emerald-400",
    amber: "bg-gradient-to-r from-amber-500 to-amber-400",
    red: "bg-gradient-to-r from-red-500 to-red-400",
  };

  return (
    <div className={cn("space-y-1", className)}>
      {showLabel && (
        <div className="flex justify-between text-sm text-slate-500 dark:text-slate-400">
          <span>{percent}% used</span>
        </div>
      )}
      <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
        <div
          className={cn(
            "h-full rounded-full transition-all duration-500",
            colorClasses[color],
          )}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
