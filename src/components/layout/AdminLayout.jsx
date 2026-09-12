import { Link, Outlet, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import {
  FiBarChart2,
  FiUsers,
  FiActivity,
  FiServer,
  FiLogOut,
  FiMenu,
  FiX,
} from "react-icons/fi";
import Logo from "../ui/Logo";
import ThemeToggle from "../ui/ThemeToggle";
import Avatar from "../ui/Avatar";
import { useAuth } from "../../context/AuthContext";
import Badge from "../ui/Badge";

const adminNav = [
  { label: "Analytics", icon: FiBarChart2, path: "/admin" },
  { label: "User Management", icon: FiUsers, path: "/admin/users" },
  { label: "System Health", icon: FiActivity, path: "/admin/health" },
];

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const { logout } = useAuth();

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex">
      {/* Sidebar */}
      <aside className="hidden lg:flex flex-col w-64 bg-slate-900/80 backdrop-blur-xl border-r border-slate-800 fixed h-full">
        <div className="p-6">
          <Logo />
          <Badge variant="brand" className="mt-2">
            Super Admin
          </Badge>
        </div>
        <nav className="flex-1 px-4 space-y-1">
          {adminNav.map(({ label, icon: Icon, path }) => {
            const active = location.pathname === path;
            return (
              <Link
                key={path}
                to={path}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                  active
                    ? "bg-brand-500/20 text-brand-400"
                    : "text-slate-400 hover:bg-slate-800 hover:text-slate-200"
                }`}
              >
                <Icon className="w-5 h-5" />
                {label}
              </Link>
            );
          })}
        </nav>
        <div className="p-4 border-t border-slate-800 space-y-2">
          <Link
            to="/dashboard"
            className="flex items-center gap-3 px-4 py-2 rounded-xl text-sm text-slate-400 hover:text-brand-400 transition-colors"
          >
            <FiServer className="w-4 h-4" />
            User Dashboard
          </Link>
          <button
            onClick={logout}
            className="flex items-center gap-3 px-4 py-2 rounded-xl text-sm text-slate-400 hover:text-red-400 transition-colors"
          >
            <FiLogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      </aside>

      <AnimatePresence>
        {sidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="lg:hidden fixed inset-0 bg-black/60 z-40"
              onClick={() => setSidebarOpen(false)}
            />
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              className="lg:hidden fixed left-0 top-0 bottom-0 w-64 bg-slate-900 z-50 p-6"
            >
              <div className="flex justify-between items-center mb-6">
                <Logo />
                <button onClick={() => setSidebarOpen(false)}>
                  <FiX className="w-6 h-6" />
                </button>
              </div>
              <nav className="space-y-1">
                {adminNav.map(({ label, icon: Icon, path }) => (
                  <Link
                    key={path}
                    to={path}
                    onClick={() => setSidebarOpen(false)}
                    className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-slate-400"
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

      <div className="flex-1 lg:ml-64">
        <header className="sticky top-0 z-30 bg-slate-900/80 backdrop-blur-xl border-b border-slate-800 px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                className="lg:hidden p-2 rounded-xl hover:bg-slate-800"
                onClick={() => setSidebarOpen(true)}
              >
                <FiMenu className="w-6 h-6" />
              </button>
              <div>
                <h1 className="text-lg font-semibold">Admin Console</h1>
                <p className="text-xs text-slate-500">FileNest Platform</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <ThemeToggle />
              <Avatar name="Admin User" size="sm" />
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
