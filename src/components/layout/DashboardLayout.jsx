import { useState } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiHome,
  FiFolder,
  FiUploadCloud,
  FiSettings,
  FiLogOut,
  FiMenu,
  FiX,
  FiSearch,
  FiBell,
} from "react-icons/fi";
import Logo from "../ui/Logo";
import { useAuth } from "../../context/AuthContext";
import Avatar from "../ui/Avatar";
import ThemeToggle from "../ui/ThemeToggle";

const navItems = [
  { label: "Dashboard", icon: FiHome, path: "/dashboard" },
  { label: "My Files", icon: FiFolder, path: "/dashboard/files" },
  { label: "Upload", icon: FiUploadCloud, path: "/dashboard/upload" },
  { label: "Settings", icon: FiSettings, path: "/dashboard/settings" },
];

export default function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const { logout, user } = useAuth();

  return (
    <div className="min-h-screen mesh-bg flex">
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex flex-col w-64 glass border-r border-slate-200/50 dark:border-slate-700/50 fixed h-full">
        <div className="p-6">
          <Logo />
        </div>
        <nav className="flex-1 px-4 space-y-1">
          {navItems.map(({ label, icon: Icon, path }) => {
            const active = location.pathname === path;
            return (
              <Link
                key={path}
                to={path}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                  active
                    ? "bg-brand-500/10 text-brand-600 dark:text-brand-400"
                    : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/50"
                }`}
              >
                <Icon className="w-5 h-5" />
                {label}
              </Link>
            );
          })}
        </nav>
        <div className="p-4 border-t border-slate-200/50 dark:border-slate-700/50">
          <button
            onClick={logout}
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-slate-500 hover:text-red-500 transition-colors"
          >
            <FiLogOut className="w-5 h-5" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Mobile sidebar overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="lg:hidden fixed inset-0 bg-black/50 z-40"
              onClick={() => setSidebarOpen(false)}
            />
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              className="lg:hidden fixed left-0 top-0 bottom-0 w-64 glass z-50 flex flex-col"
            >
              <div className="p-6 flex justify-between items-center">
                <Logo />
                <button onClick={() => setSidebarOpen(false)}>
                  <FiX className="w-6 h-6" />
                </button>
              </div>
              <nav className="flex-1 px-4 space-y-1">
                {navItems.map(({ label, icon: Icon, path }) => (
                  <Link
                    key={path}
                    to={path}
                    onClick={() => setSidebarOpen(false)}
                    className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-slate-600 dark:text-slate-400"
                  >
                    <Icon className="w-5 h-5" />
                    {label}
                  </Link>
                ))}
              </nav>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main content */}
      <div className="flex-1 lg:ml-64">
        <header className="sticky top-0 z-30 glass border-b border-slate-200/50 dark:border-slate-700/50 px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-4 flex-1">
              <button
                className="lg:hidden p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800"
                onClick={() => setSidebarOpen(true)}
              >
                <FiMenu className="w-6 h-6" />
              </button>
              <div className="relative flex-1 max-w-md hidden sm:block">
                <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  type="search"
                  placeholder="Search files..."
                  className="input-field pl-12 py-2.5"
                />
              </div>
            </div>
            <div className="flex items-center gap-3">
              <ThemeToggle />
              <button className="p-2.5 rounded-xl glass relative">
                <FiBell className="w-5 h-5" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-brand-500 rounded-full" />
              </button>
              <div className="flex items-center gap-3 pl-3 border-l border-slate-200 dark:border-slate-700">
                <Avatar name={user?.name || "User"} size="sm" />
                <div className="hidden sm:block">
                  <p className="text-sm font-medium">{user?.name || "User"}</p>
                  <p className="text-xs text-slate-500">
                    {user?.plan || "FREE"} Plan
                  </p>
                </div>
              </div>
            </div>
          </div>
        </header>

        <main className="p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
