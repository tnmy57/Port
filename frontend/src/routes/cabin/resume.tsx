import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { Save, Plus, Trash2, ExternalLink } from "lucide-react";

const API = "http://localhost:4000";

export const Route = createFileRoute("/cabin/resume")({ component: CabinResume });

interface ResumeData {
  name: string; title: string; email: string; phone?: string; location?: string; website?: string; summary: string;
  links: { label: string; url: string }[];
  experience: { company: string; role: string; startDate: string; endDate?: string; current?: boolean; description: string; highlights: string[] }[];
  education: { institution: string; degree: string; field: string; startDate: string; endDate?: string }[];
  skills: { category: string; items: string[] }[];
}

const emptyResume: ResumeData = { name: "", title: "", email: "", phone: "", location: "", website: "", summary: "", links: [], experience: [], education: [], skills: [] };

function CabinResume() {
  const [data, setData] = useState<ResumeData>(emptyResume);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState("");
  const token = localStorage.getItem("cabin_token");

  useEffect(() => {
    fetch(`${API}/api/resume`).then(r => r.ok ? r.json() : null).then(d => { if (d?.name) setData(d); }).finally(() => setLoading(false));
  }, []);

  const save = async () => {
    setSaving(true); setMsg("");
    try {
      const res = await fetch(`${API}/api/resume`, { method: "PUT", headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` }, body: JSON.stringify(data) });
      if (res.ok) setMsg("✅ Saved!"); else { const d = await res.json(); setMsg(`❌ ${d.error}`); }
    } catch { setMsg("❌ Network error"); } finally { setSaving(false); setTimeout(() => setMsg(""), 3000); }
  };

  if (loading) return <div className="text-center py-20 text-[var(--sea-ink-soft)]">Loading...</div>;

  return (
    <div className="max-w-3xl">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-semibold text-[var(--sea-ink)]">Resume</h1>
          <p className="text-sm text-[var(--sea-ink-soft)] mt-1">Your resume as JSON at <code className="text-xs">/api/resume</code></p>
        </div>
        <div className="flex items-center gap-3">
          {msg && <span className="text-sm">{msg}</span>}
          <a href={`${API}/api/resume`} target="_blank" className="p-2 rounded-xl hover:bg-[var(--surface-strong)] transition-colors" title="View JSON"><ExternalLink size={16} /></a>
          <button onClick={save} disabled={saving} className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#ff4d4d] to-[#e03e3e] text-white text-sm font-semibold shadow-md disabled:opacity-50"><Save size={16} />{saving ? "Saving..." : "Save"}</button>
        </div>
      </div>

      <div className="space-y-6">
        {/* Basic Info */}
        <section className="island-shell rounded-2xl p-5 space-y-4">
          <h2 className="text-sm font-semibold text-[var(--sea-ink)]">Basic Info</h2>
          <div className="grid grid-cols-2 gap-4">
            <Field label="Name" value={data.name} onChange={v => setData({...data, name: v})} />
            <Field label="Title" value={data.title} onChange={v => setData({...data, title: v})} />
            <Field label="Email" value={data.email} onChange={v => setData({...data, email: v})} />
            <Field label="Phone" value={data.phone||""} onChange={v => setData({...data, phone: v})} />
            <Field label="Location" value={data.location||""} onChange={v => setData({...data, location: v})} />
            <Field label="Website" value={data.website||""} onChange={v => setData({...data, website: v})} />
          </div>
          <div><label className="block text-[13px] font-medium text-[var(--sea-ink-soft)] mb-1.5">Summary</label><textarea value={data.summary} onChange={e => setData({...data, summary: e.target.value})} rows={3} className="w-full px-3 py-2 rounded-xl bg-[var(--surface)] border border-[var(--line)] text-sm resize-y" /></div>
        </section>

        {/* Links */}
        <section className="island-shell rounded-2xl p-5 space-y-3">
          <div className="flex items-center justify-between"><h2 className="text-sm font-semibold text-[var(--sea-ink)]">Links</h2><button onClick={() => setData({...data, links: [...data.links, {label:"",url:""}]})} className="text-[#ff4d4d] text-sm flex items-center gap-1"><Plus size={14}/>Add</button></div>
          {data.links.map((l, i) => (
            <div key={i} className="flex gap-3 items-end">
              <Field label="Label" value={l.label} onChange={v => { const links=[...data.links]; links[i]={...links[i],label:v}; setData({...data,links}); }} />
              <Field label="URL" value={l.url} onChange={v => { const links=[...data.links]; links[i]={...links[i],url:v}; setData({...data,links}); }} />
              <button onClick={() => setData({...data, links: data.links.filter((_,j)=>j!==i)})} className="p-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-950/30 mb-0.5"><Trash2 size={14} className="text-red-500"/></button>
            </div>
          ))}
        </section>

        {/* Skills */}
        <section className="island-shell rounded-2xl p-5 space-y-3">
          <div className="flex items-center justify-between"><h2 className="text-sm font-semibold text-[var(--sea-ink)]">Skills</h2><button onClick={() => setData({...data, skills: [...data.skills, {category:"",items:[]}]})} className="text-[#ff4d4d] text-sm flex items-center gap-1"><Plus size={14}/>Add Category</button></div>
          {data.skills.map((s, i) => (
            <div key={i} className="flex gap-3 items-end">
              <Field label="Category" value={s.category} onChange={v => { const skills=[...data.skills]; skills[i]={...skills[i],category:v}; setData({...data,skills}); }} />
              <Field label="Items (comma-separated)" value={s.items.join(", ")} onChange={v => { const skills=[...data.skills]; skills[i]={...skills[i],items:v.split(",").map(x=>x.trim()).filter(Boolean)}; setData({...data,skills}); }} />
              <button onClick={() => setData({...data, skills: data.skills.filter((_,j)=>j!==i)})} className="p-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-950/30 mb-0.5"><Trash2 size={14} className="text-red-500"/></button>
            </div>
          ))}
        </section>

        {/* Experience */}
        <section className="island-shell rounded-2xl p-5 space-y-3">
          <div className="flex items-center justify-between"><h2 className="text-sm font-semibold text-[var(--sea-ink)]">Experience</h2><button onClick={() => setData({...data, experience: [...data.experience, {company:"",role:"",startDate:"",description:"",highlights:[]}]})} className="text-[#ff4d4d] text-sm flex items-center gap-1"><Plus size={14}/>Add</button></div>
          {data.experience.map((exp, i) => (
            <div key={i} className="p-4 rounded-xl bg-[var(--surface)] border border-[var(--line)] space-y-3">
              <div className="flex justify-between"><span className="text-sm font-medium text-[var(--sea-ink)]">{exp.company || "New Experience"}</span><button onClick={() => setData({...data, experience: data.experience.filter((_,j)=>j!==i)})} className="p-1 rounded hover:bg-red-50 dark:hover:bg-red-950/30"><Trash2 size={13} className="text-red-500"/></button></div>
              <div className="grid grid-cols-2 gap-3">
                <Field label="Company" value={exp.company} onChange={v => { const e=[...data.experience]; e[i]={...e[i],company:v}; setData({...data,experience:e}); }} />
                <Field label="Role" value={exp.role} onChange={v => { const e=[...data.experience]; e[i]={...e[i],role:v}; setData({...data,experience:e}); }} />
                <Field label="Start Date" value={exp.startDate} onChange={v => { const e=[...data.experience]; e[i]={...e[i],startDate:v}; setData({...data,experience:e}); }} />
                <Field label="End Date" value={exp.endDate||""} onChange={v => { const e=[...data.experience]; e[i]={...e[i],endDate:v}; setData({...data,experience:e}); }} />
              </div>
              <div><label className="block text-[13px] font-medium text-[var(--sea-ink-soft)] mb-1">Description</label><textarea value={exp.description} onChange={e2 => { const e=[...data.experience]; e[i]={...e[i],description:e2.target.value}; setData({...data,experience:e}); }} rows={2} className="w-full px-3 py-2 rounded-lg bg-[var(--foam)] border border-[var(--line)] text-sm resize-y" /></div>
              <Field label="Highlights (comma-separated)" value={exp.highlights.join(", ")} onChange={v => { const e=[...data.experience]; e[i]={...e[i],highlights:v.split(",").map(x=>x.trim()).filter(Boolean)}; setData({...data,experience:e}); }} />
            </div>
          ))}
        </section>

        {/* Education */}
        <section className="island-shell rounded-2xl p-5 space-y-3">
          <div className="flex items-center justify-between"><h2 className="text-sm font-semibold text-[var(--sea-ink)]">Education</h2><button onClick={() => setData({...data, education: [...data.education, {institution:"",degree:"",field:"",startDate:""}]})} className="text-[#ff4d4d] text-sm flex items-center gap-1"><Plus size={14}/>Add</button></div>
          {data.education.map((edu, i) => (
            <div key={i} className="p-4 rounded-xl bg-[var(--surface)] border border-[var(--line)] space-y-3">
              <div className="flex justify-between"><span className="text-sm font-medium">{edu.institution || "New Education"}</span><button onClick={() => setData({...data, education: data.education.filter((_,j)=>j!==i)})} className="p-1 rounded hover:bg-red-50 dark:hover:bg-red-950/30"><Trash2 size={13} className="text-red-500"/></button></div>
              <div className="grid grid-cols-2 gap-3">
                <Field label="Institution" value={edu.institution} onChange={v => { const e=[...data.education]; e[i]={...e[i],institution:v}; setData({...data,education:e}); }} />
                <Field label="Degree" value={edu.degree} onChange={v => { const e=[...data.education]; e[i]={...e[i],degree:v}; setData({...data,education:e}); }} />
                <Field label="Field" value={edu.field} onChange={v => { const e=[...data.education]; e[i]={...e[i],field:v}; setData({...data,education:e}); }} />
                <Field label="Start-End" value={`${edu.startDate}${edu.endDate ? " - "+edu.endDate : ""}`} onChange={v => { const parts=v.split("-").map(x=>x.trim()); const e=[...data.education]; e[i]={...e[i],startDate:parts[0]||"",endDate:parts[1]||""}; setData({...data,education:e}); }} />
              </div>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
}

function Field({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <div className="flex-1">
      <label className="block text-[13px] font-medium text-[var(--sea-ink-soft)] mb-1.5">{label}</label>
      <input type="text" value={value} onChange={e => onChange(e.target.value)} className="w-full px-3 py-2 rounded-xl bg-[var(--surface)] border border-[var(--line)] text-[var(--sea-ink)] text-sm focus:outline-none focus:ring-2 focus:ring-[#ff4d4d]/30 transition-all" />
    </div>
  );
}
