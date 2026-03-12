import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect, useCallback } from "react";
import { Plus, Pencil, Trash2, X, Calendar } from "lucide-react";

const API = "http://localhost:4000";

export const Route = createFileRoute("/cabin/blogs")({
  component: CabinBlogs,
});

interface Blog {
  id: number;
  title: string;
  slug: string;
  excerpt: string | null;
  content: string | null;
  coverImageUrl: string | null;
  tags: string[];
  status: "draft" | "published";
  publishedAt: string | null;
  createdAt: string;
}

function CabinBlogs() {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Blog | null>(null);
  const token = localStorage.getItem("cabin_token");

  const fetchBlogs = useCallback(async () => {
    const res = await fetch(`${API}/api/blogs/admin/all`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();
    setBlogs(data.blogs || []);
    setLoading(false);
  }, [token]);

  useEffect(() => { fetchBlogs(); }, [fetchBlogs]);

  const handleDelete = async (id: number) => {
    if (!confirm("Delete this blog post?")) return;
    await fetch(`${API}/api/blogs/${id}`, { method: "DELETE", headers: { Authorization: `Bearer ${token}` } });
    fetchBlogs();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-semibold text-[var(--sea-ink)]">Blog Posts</h1>
          <p className="text-sm text-[var(--sea-ink-soft)] mt-1">Write and manage articles.</p>
        </div>
        <button onClick={() => { setEditing(null); setShowForm(true); }} className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#ff4d4d] to-[#e03e3e] text-white text-sm font-semibold shadow-md hover:shadow-lg transition-all">
          <Plus size={16} /> New Post
        </button>
      </div>

      {loading ? (
        <div className="text-center py-20 text-[var(--sea-ink-soft)]">Loading...</div>
      ) : blogs.length === 0 ? (
        <div className="text-center py-20 island-shell rounded-2xl">
          <p className="text-[var(--sea-ink-soft)]">No blog posts yet.</p>
        </div>
      ) : (
        <div className="grid gap-4">
          {blogs.map((blog) => (
            <div key={blog.id} className="island-shell rounded-2xl p-5 flex items-start justify-between gap-4">
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="text-[15px] font-semibold text-[var(--sea-ink)] truncate">{blog.title}</h3>
                  <span className={`text-[11px] px-2 py-0.5 rounded-full font-medium shrink-0 ${blog.status === "published" ? "bg-green-100 text-green-700 dark:bg-green-950/40 dark:text-green-400" : "bg-orange-100 text-orange-700 dark:bg-orange-950/40 dark:text-orange-400"}`}>{blog.status}</span>
                </div>
                <p className="text-sm text-[var(--sea-ink-soft)] truncate">{blog.excerpt || "No excerpt"}</p>
                <div className="flex items-center gap-3 mt-2">
                  {blog.tags.length > 0 && <div className="flex flex-wrap gap-1.5">{blog.tags.map((t) => <span key={t} className="text-[11px] px-2 py-0.5 rounded-md bg-[var(--chip-bg)] border border-[var(--chip-line)] text-[var(--sea-ink-soft)]">#{t}</span>)}</div>}
                  {blog.publishedAt && <span className="flex items-center gap-1 text-[11px] text-[var(--sea-ink-soft)]"><Calendar size={11} />{new Date(blog.publishedAt).toLocaleDateString()}</span>}
                </div>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <button onClick={() => { setEditing(blog); setShowForm(true); }} className="p-2 rounded-lg hover:bg-[var(--surface-strong)] transition-colors"><Pencil size={15} className="text-[var(--sea-ink-soft)]" /></button>
                <button onClick={() => handleDelete(blog.id)} className="p-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors"><Trash2 size={15} className="text-red-500" /></button>
              </div>
            </div>
          ))}
        </div>
      )}

      {showForm && <BlogForm blog={editing} onClose={() => { setShowForm(false); setEditing(null); }} onSaved={() => { setShowForm(false); setEditing(null); fetchBlogs(); }} />}
    </div>
  );
}

function BlogForm({ blog, onClose, onSaved }: { blog: Blog | null; onClose: () => void; onSaved: () => void }) {
  const [form, setForm] = useState({ title: blog?.title || "", slug: blog?.slug || "", excerpt: blog?.excerpt || "", content: blog?.content || "", coverImageUrl: blog?.coverImageUrl || "", tags: blog?.tags?.join(", ") || "", status: blog?.status || "draft" as const, publishedAt: blog?.publishedAt ? new Date(blog.publishedAt).toISOString().slice(0, 16) : "" });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const token = localStorage.getItem("cabin_token");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true); setError("");
    const body = { ...form, tags: form.tags.split(",").map(s => s.trim()).filter(Boolean), publishedAt: form.publishedAt ? new Date(form.publishedAt).toISOString() : undefined };
    try {
      const url = blog ? `${API}/api/blogs/${blog.id}` : `${API}/api/blogs`;
      const res = await fetch(url, { method: blog ? "PUT" : "POST", headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` }, body: JSON.stringify(body) });
      if (!res.ok) { const d = await res.json(); setError(d.error || "Failed"); return; }
      onSaved();
    } catch { setError("Network error"); } finally { setSaving(false); }
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-start justify-center pt-10 pb-10 px-4 overflow-y-auto">
      <div className="fixed inset-0 bg-black/30 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-2xl island-shell rounded-2xl p-6 z-10">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-[var(--sea-ink)]">{blog ? "Edit Post" : "New Post"}</h2>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-[var(--surface-strong)]"><X size={18} /></button>
        </div>
        {error && <div className="text-sm text-red-600 bg-red-50 dark:bg-red-950/30 px-4 py-2.5 rounded-xl mb-4">{error}</div>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div><label className="block text-[13px] font-medium text-[var(--sea-ink-soft)] mb-1.5">Title</label><input type="text" value={form.title} onChange={e => setForm({...form, title: e.target.value, slug: form.slug || e.target.value.toLowerCase().replace(/[^a-z0-9]+/g, "-")})} required className="w-full px-3 py-2 rounded-xl bg-[var(--surface)] border border-[var(--line)] text-sm" /></div>
            <div><label className="block text-[13px] font-medium text-[var(--sea-ink-soft)] mb-1.5">Slug</label><input type="text" value={form.slug} onChange={e => setForm({...form, slug: e.target.value})} required className="w-full px-3 py-2 rounded-xl bg-[var(--surface)] border border-[var(--line)] text-sm" /></div>
          </div>
          <div><label className="block text-[13px] font-medium text-[var(--sea-ink-soft)] mb-1.5">Excerpt</label><textarea value={form.excerpt} onChange={e => setForm({...form, excerpt: e.target.value})} rows={2} className="w-full px-3 py-2 rounded-xl bg-[var(--surface)] border border-[var(--line)] text-sm resize-y" /></div>
          <div><label className="block text-[13px] font-medium text-[var(--sea-ink-soft)] mb-1.5">Content (Markdown)</label><textarea value={form.content} onChange={e => setForm({...form, content: e.target.value})} rows={12} className="w-full px-3 py-2 rounded-xl bg-[var(--surface)] border border-[var(--line)] text-sm resize-y font-mono" /></div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="block text-[13px] font-medium text-[var(--sea-ink-soft)] mb-1.5">Cover Image URL</label><input type="text" value={form.coverImageUrl} onChange={e => setForm({...form, coverImageUrl: e.target.value})} className="w-full px-3 py-2 rounded-xl bg-[var(--surface)] border border-[var(--line)] text-sm" /></div>
            <div><label className="block text-[13px] font-medium text-[var(--sea-ink-soft)] mb-1.5">Tags (comma-separated)</label><input type="text" value={form.tags} onChange={e => setForm({...form, tags: e.target.value})} className="w-full px-3 py-2 rounded-xl bg-[var(--surface)] border border-[var(--line)] text-sm" /></div>
          </div>
          <div className="flex items-center gap-6">
            <div><label className="block text-[13px] font-medium text-[var(--sea-ink-soft)] mb-1.5">Status</label><select value={form.status} onChange={e => setForm({...form, status: e.target.value as "draft"|"published"})} className="px-3 py-2 rounded-xl bg-[var(--surface)] border border-[var(--line)] text-sm"><option value="draft">Draft</option><option value="published">Published</option></select></div>
            <div><label className="block text-[13px] font-medium text-[var(--sea-ink-soft)] mb-1.5">Publish Date</label><input type="datetime-local" value={form.publishedAt} onChange={e => setForm({...form, publishedAt: e.target.value})} className="px-3 py-2 rounded-xl bg-[var(--surface)] border border-[var(--line)] text-sm" /></div>
          </div>
          <div className="flex justify-end gap-3 pt-4 border-t border-[var(--line)]">
            <button type="button" onClick={onClose} className="px-4 py-2 rounded-xl text-sm text-[var(--sea-ink-soft)] hover:bg-[var(--surface-strong)]">Cancel</button>
            <button type="submit" disabled={saving} className="px-6 py-2 rounded-xl bg-gradient-to-r from-[#ff4d4d] to-[#e03e3e] text-white text-sm font-semibold shadow-md disabled:opacity-50">{saving ? "Saving..." : blog ? "Update" : "Create"}</button>
          </div>
        </form>
      </div>
    </div>
  );
}
