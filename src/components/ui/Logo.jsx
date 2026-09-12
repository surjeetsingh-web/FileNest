import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function Logo({ size = "md", linkTo = "/" }) {
  const sizes = {
    sm: { box: "w-9 h-9", cloud: "w-6 h-6", text: "text-lg" },
    md: { box: "w-11 h-11", cloud: "w-7 h-7", text: "text-xl" },
    lg: { box: "w-14 h-14", cloud: "w-9 h-9", text: "text-2xl" },
  };
  const s = sizes[size] || sizes.md;

  return (
    <Link to={linkTo} aria-label="FileNest Home" className="flex items-center gap-2.5 group">
      <motion.div
        whileHover={{ y: -2, rotate: 2, scale: 1.03 }}
        transition={{ type: "spring", stiffness: 300, damping: 15 }}
        className={`${s.box} shrink-0 rounded-2xl bg-gradient-to-br from-brand-500 via-indigo-500 to-purple-600 shadow-lg shadow-brand-500/30 flex items-center justify-center`}
      >
        <svg viewBox="0 0 48 48" className={s.cloud} fill="none" aria-hidden="true">
          <path d="M14.5 35.5h20.2a8.8 8.8 0 0 0 1.2-17.5A12.3 12.3 0 0 0 12.5 20a7.8 7.8 0 0 0 2 15.5Z" stroke="white" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M19 25.5h11.5l2.5 2.8v7.2H19v-10Z" fill="white" fillOpacity=".95"/>
          <path d="M19 25.5h8l2.5 2.8H19v-2.8Z" fill="white"/>
        </svg>
      </motion.div>
      <span className={`${s.text} font-bold tracking-tight`}>File<span className="gradient-text">Nest</span></span>
    </Link>
  );
}
