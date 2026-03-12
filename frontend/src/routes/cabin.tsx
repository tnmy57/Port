import { createFileRoute, Link, Outlet, useNavigate } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import {
  LayoutDashboard,
  FolderKanban,
  FileText,
  User,
  Image,
  LogOut,
  Menu,
  X,
} from "lucide-react";

const API = "http://localhost:4000";

export const Route = createFileRoute("/cabin")({
  component: CabinLayout,
});

function CabinLayout() {
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  // Check for existing auth on mount
  useEffect(() => {
    const stored = localStorage.getItem("cabin_token");
    if (stored) {
      setToken(stored);
      fetch(`${API}/api/auth/me`, {
        headers: { Authorization: `Bearer ${stored}` },
      })
        .then((r) => (r.ok ? r.json() : Promise.reject()))
        .then((d) => setUser(d.user))
        .catch(() => {
          localStorage.removeItem("cabin_token");
          setToken(null);
        });
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("cabin_token");
    setToken(null);
    setUser(null);
    navigate({ to: "/cabin" });
  };

  // ─── Login Form ───
  if (!token) {
    return <LoginForm onSuccess={(t, u) => { setToken(t); setUser(u); localStorage.setItem("cabin_token", t); }} />;
  }

  const navItems = [
    { to: "/cabin/" as const, icon: LayoutDashboard, label: "Dashboard" },
    { to: "/cabin/projects" as const, icon: FolderKanban, label: "Projects" },
    { to: "/cabin/blogs" as const, icon: FileText, label: "Blog Posts" },
    { to: "/cabin/resume" as const, icon: User, label: "Resume" },
    { to: "/cabin/media" as const, icon: Image, label: "Media" },
  ];

  return (
    <div className="flex min-h-screen bg-[var(--bg-base)]">
      {/* Mobile sidebar toggle */}
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="fixed top-4 left-4 z-[60] lg:hidden p-2 rounded-xl bg-[var(--surface-strong)] border border-[var(--line)] backdrop-blur-xl"
      >
        {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-[var(--foam)] dark:bg-[var(--foam)] border-r border-[var(--line)] flex flex-col transition-transform duration-300 lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Brand */}
        <div className="p-6 border-b border-[var(--line)]">
          <Link to="/cabin/" className="flex items-center gap-3 no-underline group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#ff4d4d] to-[#ff8a65] flex items-center justify-center text-white font-bold text-sm shadow-md">
              C
            </div>
            <div>
              <span className="text-lg font-semibold tracking-tight text-[var(--sea-ink)]">
                Cabin
              </span>
              <span className="block text-[11px] text-[var(--sea-ink-soft)] -mt-0.5">
                Content Studio
              </span>
            </div>
          </Link>
        </div>

        {/* Nav */}
        <nav className="flex-1 p-4 space-y-1">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              onClick={() => setSidebarOpen(false)}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-[14px] font-medium text-[var(--sea-ink-soft)] hover:bg-[var(--surface-strong)] hover:text-[var(--sea-ink)] transition-all no-underline group"
              activeProps={{
                className:
                  "!bg-[rgba(255,77,77,0.08)] !text-[#ff4d4d] dark:!bg-[rgba(255,77,77,0.12)]",
              }}
              activeOptions={{ exact: item.to === "/cabin/" }}
            >
              <item.icon size={18} strokeWidth={1.8} />
              {item.label}
            </Link>
          ))}
        </nav>

        {/* User / Logout */}
        <div className="p-4 border-t border-[var(--line)]">
          {user && (
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#ff4d4d] to-[#e03e3e] flex items-center justify-center text-white text-xs font-bold">
                {user.name.charAt(0).toUpperCase()}
              </div>
              <div className="min-w-0">
                <p className="text-sm font-medium text-[var(--sea-ink)] truncate">{user.name}</p>
                <p className="text-[11px] text-[var(--sea-ink-soft)] truncate">{user.email}</p>
              </div>
            </div>
          )}
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 w-full px-3 py-2 rounded-xl text-[13px] font-medium text-[var(--sea-ink-soft)] hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950/30 transition-colors"
          >
            <LogOut size={16} />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/20 backdrop-blur-sm lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <main className="flex-1 lg:ml-64 p-6 md:p-10">
        <Outlet />
      </main>
    </div>
  );
}

// ─── Login Form Component ───

function LoginForm({
  onSuccess,
}: {
  onSuccess: (token: string, user: { name: string; email: string }) => void;
}) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch(`${API}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Login failed");
        return;
      }

      onSuccess(data.token, data.user);
    } catch {
      setError("Cannot connect to the backend. Is it running?");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--bg-base)] px-4">
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#ff4d4d] to-[#ff8a65] flex items-center justify-center text-white font-bold text-2xl shadow-lg mx-auto mb-4">
            C
          </div>
          <h1 className="text-2xl font-semibold text-[var(--sea-ink)]">
            Cabin
          </h1>
          <p className="text-sm text-[var(--sea-ink-soft)] mt-1">
            Sign in to your content studio
          </p>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="island-shell rounded-2xl p-6 space-y-4"
        >
          {error && (
            <div className="text-sm text-red-600 bg-red-50 dark:bg-red-950/30 dark:text-red-400 px-4 py-2.5 rounded-xl">
              {error}
            </div>
          )}

          <div>
            <label className="block text-[13px] font-medium text-[var(--sea-ink-soft)] mb-1.5">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-4 py-2.5 rounded-xl bg-[var(--surface)] border border-[var(--line)] text-[var(--sea-ink)] text-sm focus:outline-none focus:ring-2 focus:ring-[#ff4d4d]/30 focus:border-[#ff4d4d]/50 transition-all"
              placeholder="you@example.com"
            />
          </div>

          <div>
            <label className="block text-[13px] font-medium text-[var(--sea-ink-soft)] mb-1.5">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full px-4 py-2.5 rounded-xl bg-[var(--surface)] border border-[var(--line)] text-[var(--sea-ink)] text-sm focus:outline-none focus:ring-2 focus:ring-[#ff4d4d]/30 focus:border-[#ff4d4d]/50 transition-all"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#ff4d4d] to-[#e03e3e] text-white text-sm font-semibold shadow-md hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <p className="text-center text-[11px] text-[var(--sea-ink-soft)] mt-6">
          <Link to="/" className="hover:text-[#ff4d4d] transition-colors">
            ← Back to portfolio
          </Link>
        </p>
      </div>
    </div>
  );
}
