import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Logo from "../ui/Logo";
import ThemeToggle from "../ui/ThemeToggle";

export default function AuthLayout({ children, title, subtitle }) {
  return (
    <div className="min-h-screen mesh-bg flex">
      {/* Left panel - branding */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden items-center justify-center p-12">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-600/20 via-purple-600/10 to-blue-600/20" />
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          className="relative z-10 max-w-md"
        >
          <Logo size="lg" />
          <h2 className="mt-8 text-3xl font-bold leading-tight">
            Your files,{" "}
            <span className="gradient-text">everywhere you need them</span>
          </h2>
          <p className="mt-4 text-slate-600 dark:text-slate-400 text-lg">
            Join 12,000+ teams storing and sharing files securely with
            FileNest's distributed infrastructure.
          </p>
          <div className="mt-8 flex gap-4">
            {["99.99% uptime", "256-bit encryption", "12 regions"].map(
              (stat) => (
                <div
                  key={stat}
                  className="glass-card px-4 py-2 text-sm font-medium"
                >
                  {stat}
                </div>
              ),
            )}
          </div>
        </motion.div>

        {/* Floating orbs */}
        <motion.div
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 6, repeat: Infinity }}
          className="absolute top-20 right-20 w-32 h-32 rounded-full bg-brand-500/20 blur-3xl"
        />
        <motion.div
          animate={{ y: [0, 20, 0] }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute bottom-20 left-20 w-40 h-40 rounded-full bg-purple-500/20 blur-3xl"
        />
      </div>

      {/* Right panel - form */}
      <div className="flex-1 flex flex-col">
        <div className="flex justify-between items-center p-6">
          <Link to="/" className="lg:hidden">
            <Logo />
          </Link>
          <div className="ml-auto">
            <ThemeToggle />
          </div>
        </div>

        <div className="flex-1 flex items-center justify-center p-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full max-w-md"
          >
            <div className="glass-card p-8">
              <h1 className="text-2xl font-bold">{title}</h1>
              {subtitle && (
                <p className="mt-2 text-slate-500 dark:text-slate-400">
                  {subtitle}
                </p>
              )}
              <div className="mt-8">{children}</div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
