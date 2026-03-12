import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { FolderKanban, FileText, User, Activity } from "lucide-react";

const API = "http://localhost:4000";

export const Route = createFileRoute("/cabin/")({
  component: CabinDashboard,
});

function CabinDashboard() {
  const [stats, setStats] = useState({
    projects: 0,
    blogs: 0,
    hasResume: false,
  });
  const [health, setHealth] = useState<{ status: string; uptime: number } | null>(null);

  useEffect(() => {
    const token = localStorage.getItem("cabin_token");
    const headers: Record<string, string> = {};
    if (token) headers.Authorization = `Bearer ${token}`;

    // Fetch stats
    Promise.all([
      fetch(`${API}/api/projects/admin/all`, { headers }).then((r) => r.ok ? r.json() : { projects: [] }),
      fetch(`${API}/api/blogs/admin/all`, { headers }).then((r) => r.ok ? r.json() : { blogs: [] }),
      fetch(`${API}/api/resume`).then((r) => r.ok ? r.json() : null),
      fetch(`${API}/api/health`).then((r) => r.ok ? r.json() : null),
    ]).then(([projectsData, blogsData, resumeData, healthData]) => {
      setStats({
        projects: projectsData.projects?.length || 0,
        blogs: blogsData.blogs?.length || 0,
        hasResume: !!resumeData?.name,
      });
      setHealth(healthData);
    });
  }, []);

  const cards = [
    {
      icon: FolderKanban,
      label: "Projects",
      value: stats.projects,
      color: "from-[#ff4d4d] to-[#ff8a65]",
    },
    {
      icon: FileText,
      label: "Blog Posts",
      value: stats.blogs,
      color: "from-[#6366f1] to-[#8b5cf6]",
    },
    {
      icon: User,
      label: "Resume",
      value: stats.hasResume ? "Active" : "Not Set",
      color: "from-[#10b981] to-[#34d399]",
    },
    {
      icon: Activity,
      label: "API Status",
      value: health?.status === "ok" ? "Online" : "Offline",
      color: health?.status === "ok" ? "from-[#10b981] to-[#34d399]" : "from-[#ef4444] to-[#f87171]",
    },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-[var(--sea-ink)]">Dashboard</h1>
        <p className="text-sm text-[var(--sea-ink-soft)] mt-1">
          Welcome to Cabin — your content management studio.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {cards.map((card) => (
          <div
            key={card.label}
            className="island-shell rounded-2xl p-5 flex items-start gap-4"
          >
            <div
              className={`w-10 h-10 rounded-xl bg-gradient-to-br ${card.color} flex items-center justify-center text-white shadow-md shrink-0`}
            >
              <card.icon size={18} />
            </div>
            <div>
              <p className="text-[13px] font-medium text-[var(--sea-ink-soft)]">
                {card.label}
              </p>
              <p className="text-xl font-semibold text-[var(--sea-ink)] mt-0.5">
                {card.value}
              </p>
            </div>
          </div>
        ))}
      </div>

      {health && (
        <div className="mt-8 island-shell rounded-2xl p-5">
          <h2 className="text-sm font-semibold text-[var(--sea-ink)] mb-3">
            Server Info
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
            <div>
              <span className="text-[var(--sea-ink-soft)]">Status</span>
              <p className="font-medium text-green-600 dark:text-green-400 flex items-center gap-1.5 mt-0.5">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                Online
              </p>
            </div>
            <div>
              <span className="text-[var(--sea-ink-soft)]">Uptime</span>
              <p className="font-medium text-[var(--sea-ink)] mt-0.5">
                {Math.floor(health.uptime / 60)}m {Math.floor(health.uptime % 60)}s
              </p>
            </div>
            <div>
              <span className="text-[var(--sea-ink-soft)]">API Base</span>
              <p className="font-medium text-[var(--sea-ink)] mt-0.5 font-mono text-xs">
                {API}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
