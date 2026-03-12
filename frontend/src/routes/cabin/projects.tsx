import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect, useCallback } from "react";
import { Plus, Pencil, Trash2, Star, X } from "lucide-react";

const API = "http://localhost:4000";

export const Route = createFileRoute("/cabin/projects")({
  component: CabinProjects,
});

interface Project {
  id: number;
  title: string;
  slug: string;
  description: string | null;
  content: string | null;
  techStack: string[];
  thumbnailUrl: string | null;
  liveUrl: string | null;
  githubUrl: string | null;
  status: "draft" | "published";
  featured: boolean;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
}

function CabinProjects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Project | null>(null);

  const token = localStorage.getItem("cabin_token");

  const fetchProjects = useCallback(async () => {
    try {
      const res = await fetch(`${API}/api/projects/admin/all`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setProjects(data.projects || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure you want to delete this project?")) return;
    await fetch(`${API}/api/projects/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });
    fetchProjects();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-semibold text-[var(--sea-ink)]">Projects</h1>
          <p className="text-sm text-[var(--sea-ink-soft)] mt-1">Manage your portfolio projects.</p>
        </div>
        <button
          onClick={() => { setEditing(null); setShowForm(true); }}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#ff4d4d] to-[#e03e3e] text-white text-sm font-semibold shadow-md hover:shadow-lg transition-all"
        >
          <Plus size={16} /> New Project
        </button>
      </div>

      {loading ? (
        <div className="text-center py-20 text-[var(--sea-ink-soft)]">Loading...</div>
      ) : projects.length === 0 ? (
        <div className="text-center py-20 island-shell rounded-2xl">
          <p className="text-[var(--sea-ink-soft)]">No projects yet. Create your first one!</p>
        </div>
      ) : (
        <div className="grid gap-4">
          {projects.map((project) => (
            <div key={project.id} className="island-shell rounded-2xl p-5 flex items-start justify-between gap-4">
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="text-[15px] font-semibold text-[var(--sea-ink)] truncate">{project.title}</h3>
                  {project.featured && <Star size={14} className="text-amber-500 fill-amber-500 shrink-0" />}
                  <span className={`text-[11px] px-2 py-0.5 rounded-full font-medium shrink-0 ${
                    project.status === "published"
                      ? "bg-green-100 text-green-700 dark:bg-green-950/40 dark:text-green-400"
                      : "bg-orange-100 text-orange-700 dark:bg-orange-950/40 dark:text-orange-400"
                  }`}>
                    {project.status}
                  </span>
                </div>
                <p className="text-sm text-[var(--sea-ink-soft)] truncate">{project.description || "No description"}</p>
                {project.techStack.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {project.techStack.map((tech) => (
                      <span key={tech} className="text-[11px] px-2 py-0.5 rounded-md bg-[var(--chip-bg)] border border-[var(--chip-line)] text-[var(--sea-ink-soft)]">
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <button onClick={() => { setEditing(project); setShowForm(true); }} className="p-2 rounded-lg hover:bg-[var(--surface-strong)] transition-colors" title="Edit">
                  <Pencil size={15} className="text-[var(--sea-ink-soft)]" />
                </button>
                <button onClick={() => handleDelete(project.id)} className="p-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors" title="Delete">
                  <Trash2 size={15} className="text-red-500" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal Form */}
      {showForm && (
        <ProjectForm
          project={editing}
          onClose={() => { setShowForm(false); setEditing(null); }}
          onSaved={() => { setShowForm(false); setEditing(null); fetchProjects(); }}
        />
      )}
    </div>
  );
}

// ─── Project Form Modal ───

function ProjectForm({
  project,
  onClose,
  onSaved,
}: {
  project: Project | null;
  onClose: () => void;
  onSaved: () => void;
}) {
  const [form, setForm] = useState({
    title: project?.title || "",
    slug: project?.slug || "",
    description: project?.description || "",
    content: project?.content || "",
    techStack: project?.techStack?.join(", ") || "",
    thumbnailUrl: project?.thumbnailUrl || "",
    liveUrl: project?.liveUrl || "",
    githubUrl: project?.githubUrl || "",
    status: project?.status || "draft" as "draft" | "published",
    featured: project?.featured || false,
    sortOrder: project?.sortOrder || 0,
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const token = localStorage.getItem("cabin_token");

  // Auto-generate slug from title
  const handleTitleChange = (title: string) => {
    setForm((prev) => ({
      ...prev,
      title,
      slug: prev.slug || title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError("");

    const body = {
      ...form,
      techStack: form.techStack.split(",").map((s) => s.trim()).filter(Boolean),
    };

    try {
      const url = project ? `${API}/api/projects/${project.id}` : `${API}/api/projects`;
      const res = await fetch(url, {
        method: project ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(body),
      });

      if (!res.ok) {
        const data = await res.json();
        setError(data.error || "Failed to save");
        return;
      }

      onSaved();
    } catch {
      setError("Network error");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-start justify-center pt-10 pb-10 px-4 overflow-y-auto">
      <div className="fixed inset-0 bg-black/30 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-2xl island-shell rounded-2xl p-6 z-10">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-[var(--sea-ink)]">
            {project ? "Edit Project" : "New Project"}
          </h2>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-[var(--surface-strong)] transition-colors">
            <X size={18} />
          </button>
        </div>

        {error && (
          <div className="text-sm text-red-600 bg-red-50 dark:bg-red-950/30 dark:text-red-400 px-4 py-2.5 rounded-xl mb-4">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <InputField label="Title" value={form.title} onChange={(v) => handleTitleChange(v)} required />
            <InputField label="Slug" value={form.slug} onChange={(v) => setForm({ ...form, slug: v })} required />
          </div>
          <InputField label="Description" value={form.description} onChange={(v) => setForm({ ...form, description: v })} />
          <TextAreaField label="Content (Markdown)" value={form.content} onChange={(v) => setForm({ ...form, content: v })} rows={8} />
          <InputField label="Tech Stack (comma-separated)" value={form.techStack} onChange={(v) => setForm({ ...form, techStack: v })} placeholder="React, TypeScript, Node.js" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <InputField label="Thumbnail URL" value={form.thumbnailUrl} onChange={(v) => setForm({ ...form, thumbnailUrl: v })} />
            <InputField label="Live URL" value={form.liveUrl} onChange={(v) => setForm({ ...form, liveUrl: v })} />
            <InputField label="GitHub URL" value={form.githubUrl} onChange={(v) => setForm({ ...form, githubUrl: v })} />
          </div>
          <div className="flex items-center gap-6">
            <label className="flex items-center gap-2 text-sm text-[var(--sea-ink)]">
              <select
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value as "draft" | "published" })}
                className="px-3 py-1.5 rounded-lg bg-[var(--surface)] border border-[var(--line)] text-sm"
              >
                <option value="draft">Draft</option>
                <option value="published">Published</option>
              </select>
            </label>
            <label className="flex items-center gap-2 text-sm text-[var(--sea-ink)] cursor-pointer">
              <input
                type="checkbox"
                checked={form.featured}
                onChange={(e) => setForm({ ...form, featured: e.target.checked })}
                className="rounded"
              />
              Featured
            </label>
            <InputField label="Sort Order" value={String(form.sortOrder)} onChange={(v) => setForm({ ...form, sortOrder: parseInt(v) || 0 })} type="number" />
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-[var(--line)]">
            <button type="button" onClick={onClose} className="px-4 py-2 rounded-xl text-sm font-medium text-[var(--sea-ink-soft)] hover:bg-[var(--surface-strong)] transition-colors">
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-6 py-2 rounded-xl bg-gradient-to-r from-[#ff4d4d] to-[#e03e3e] text-white text-sm font-semibold shadow-md hover:shadow-lg transition-all disabled:opacity-50"
            >
              {saving ? "Saving..." : project ? "Update" : "Create"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ─── Shared Field Components ───

function InputField({
  label,
  value,
  onChange,
  type = "text",
  required = false,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="block text-[13px] font-medium text-[var(--sea-ink-soft)] mb-1.5">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        placeholder={placeholder}
        className="w-full px-3 py-2 rounded-xl bg-[var(--surface)] border border-[var(--line)] text-[var(--sea-ink)] text-sm focus:outline-none focus:ring-2 focus:ring-[#ff4d4d]/30 transition-all"
      />
    </div>
  );
}

function TextAreaField({
  label,
  value,
  onChange,
  rows = 4,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  rows?: number;
}) {
  return (
    <div>
      <label className="block text-[13px] font-medium text-[var(--sea-ink-soft)] mb-1.5">{label}</label>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={rows}
        className="w-full px-3 py-2 rounded-xl bg-[var(--surface)] border border-[var(--line)] text-[var(--sea-ink)] text-sm focus:outline-none focus:ring-2 focus:ring-[#ff4d4d]/30 transition-all resize-y font-mono"
      />
    </div>
  );
}
