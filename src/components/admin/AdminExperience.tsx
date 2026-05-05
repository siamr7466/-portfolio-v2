import { useState, useEffect } from "react";
import type { FormEvent } from "react";
import { Plus, Trash2, Briefcase } from "lucide-react";
import type { Experience } from "../../types";

export default function AdminExperience() {
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [newExp, setNewExp] = useState<Partial<Experience>>({
    company: "",
    role: "",
    period: "",
    description: ""
  });

  const fetchData = async () => {
    const res = await fetch("/api/experience");
    const data = await res.json();
    setExperiences(data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleAdd = async (e: FormEvent) => {
    e.preventDefault();
    const token = localStorage.getItem("adminToken");
    const res = await fetch("/api/experience", {
      method: "POST",
      headers: { 
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
      },
      body: JSON.stringify(newExp),
    });

    if (res.ok) {
      setNewExp({ company: "", role: "", period: "", description: "" });
      fetchData();
    }
  };

  const handleDelete = async (id: string) => {
    const token = localStorage.getItem("adminToken");
    const res = await fetch(`/api/experience/${id}`, {
      method: "DELETE",
      headers: { "Authorization": `Bearer ${token}` }
    });
    if (res.ok) fetchData();
  };

  return (
    <div className="space-y-12">
      <header>
        <h1 className="text-4xl font-bold uppercase tracking-tighter">Experience Management</h1>
        <p className="text-secondary mt-2">Maintain your professional work history.</p>
      </header>

      {/* Add Form */}
      <section className="bg-item-hover p-8 rounded-2xl border border-border-subtle">
        <form onSubmit={handleAdd} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-1">
              <label className="text-[10px] font-bold uppercase tracking-widest text-secondary">Company</label>
              <input
                required
                className="w-full bg-bg border border-border-subtle p-3 rounded-xl outline-none focus:border-ink"
                value={newExp.company}
                onChange={e => setNewExp({...newExp, company: e.target.value})}
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold uppercase tracking-widest text-secondary">Role</label>
              <input
                required
                className="w-full bg-bg border border-border-subtle p-3 rounded-xl outline-none focus:border-ink"
                value={newExp.role}
                onChange={e => setNewExp({...newExp, role: e.target.value})}
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold uppercase tracking-widest text-secondary">Period</label>
              <input
                required
                className="w-full bg-bg border border-border-subtle p-3 rounded-xl outline-none focus:border-ink"
                value={newExp.period}
                onChange={e => setNewExp({...newExp, period: e.target.value})}
                placeholder="2022 - Present"
              />
            </div>
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-bold uppercase tracking-widest text-secondary">Description</label>
            <textarea
              required
              className="w-full bg-bg border border-border-subtle p-3 rounded-xl outline-none focus:border-ink resize-none"
              rows={3}
              value={newExp.description}
              onChange={e => setNewExp({...newExp, description: e.target.value})}
            />
          </div>
          <button className="w-full border border-accent-red text-accent-red p-4 rounded-xl font-bold uppercase tracking-widest flex items-center justify-center">
            Add Experience
          </button>
        </form>
      </section>

      {/* List */}
      <div className="space-y-4">
        {experiences.map(exp => (
          <div key={exp.id} className="bg-bg border border-border-subtle p-6 rounded-2xl flex items-center justify-between group">
            <div className="flex items-center gap-6">
              <div className="w-12 h-12 bg-item-hover rounded-xl flex items-center justify-center text-secondary">
                <Briefcase className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold uppercase tracking-tight text-lg">{exp.company}</h3>
                <p className="text-sm text-secondary">{exp.role} • {exp.period}</p>
              </div>
            </div>
            <button 
              onClick={() => handleDelete(exp.id)}
              className="border border-accent-red text-accent-red p-2 rounded-lg transition-colors text-xs font-bold uppercase"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
