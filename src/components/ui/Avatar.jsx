import { motion } from "framer-motion";

export default function Avatar({ name, size = "md", className = "" }) {
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const sizes = {
    sm: "w-8 h-8 text-xs",
    md: "w-10 h-10 text-sm",
    lg: "w-12 h-12 text-base",
    xl: "w-16 h-16 text-lg",
  };

  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className={`${sizes[size]} rounded-full bg-gradient-to-br from-brand-500 to-purple-600 flex items-center justify-center font-semibold text-white shadow-lg shadow-brand-500/20 ${className}`}
    >
      {initials}
    </motion.div>
  );
}
