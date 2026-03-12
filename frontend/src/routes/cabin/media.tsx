import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect, useCallback } from "react";
import { Upload, Copy, Check } from "lucide-react";

const API = "http://localhost:4000";

export const Route = createFileRoute("/cabin/media")({ component: CabinMedia });

interface MediaItem { id: number; url: string; altText: string | null; filename: string; mimeType: string | null; sizeBytes: number | null; createdAt: string; }

function CabinMedia() {
  const [items, setItems] = useState<MediaItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [copied, setCopied] = useState<number | null>(null);
  const token = localStorage.getItem("cabin_token");

  const fetchMedia = useCallback(async () => {
    const res = await fetch(`${API}/api/media`, { headers: { Authorization: `Bearer ${token}` } });
    if (res.ok) { const d = await res.json(); setItems(d.media || []); }
    setLoading(false);
  }, [token]);

  useEffect(() => { fetchMedia(); }, [fetchMedia]);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    const fd = new FormData(); fd.append("file", file);
    await fetch(`${API}/api/media/upload`, { method: "POST", headers: { Authorization: `Bearer ${token}` }, body: fd });
    setUploading(false);
    fetchMedia();
  };

  const copyUrl = (id: number, url: string) => {
    navigator.clipboard.writeText(`${API}${url}`);
    setCopied(id); setTimeout(() => setCopied(null), 2000);
  };

  const formatSize = (bytes: number | null) => { if (!bytes) return "—"; if (bytes < 1024) return `${bytes} B`; if (bytes < 1048576) return `${(bytes / 1024).toFixed(1)} KB`; return `${(bytes / 1048576).toFixed(1)} MB`; };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div><h1 className="text-2xl font-semibold text-[var(--sea-ink)]">Media</h1><p className="text-sm text-[var(--sea-ink-soft)] mt-1">Upload and manage images.</p></div>
        <label className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#ff4d4d] to-[#e03e3e] text-white text-sm font-semibold shadow-md cursor-pointer hover:shadow-lg transition-all">
          <Upload size={16} />{uploading ? "Uploading..." : "Upload"}
          <input type="file" className="hidden" onChange={handleUpload} accept="image/*,.pdf" />
        </label>
      </div>
      {loading ? <div className="text-center py-20 text-[var(--sea-ink-soft)]">Loading...</div> : items.length === 0 ? <div className="text-center py-20 island-shell rounded-2xl"><p className="text-[var(--sea-ink-soft)]">No media uploaded yet.</p></div> : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {items.map(item => (
            <div key={item.id} className="island-shell rounded-2xl overflow-hidden group">
              <div className="aspect-square bg-[var(--surface)] flex items-center justify-center overflow-hidden">
                {item.mimeType?.startsWith("image/") ? <img src={`${API}${item.url}`} alt={item.altText || item.filename} className="w-full h-full object-cover" /> : <span className="text-3xl">📄</span>}
              </div>
              <div className="p-3">
                <p className="text-xs font-medium text-[var(--sea-ink)] truncate">{item.filename}</p>
                <p className="text-[11px] text-[var(--sea-ink-soft)]">{formatSize(item.sizeBytes)}</p>
                <div className="flex gap-1 mt-2">
                  <button onClick={() => copyUrl(item.id, item.url)} className="flex-1 flex items-center justify-center gap-1 py-1.5 rounded-lg text-[11px] font-medium bg-[var(--surface)] hover:bg-[var(--surface-strong)] transition-colors">
                    {copied === item.id ? <><Check size={12} className="text-green-500"/>Copied</> : <><Copy size={12}/>Copy URL</>}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
