import { useState, useEffect } from "react";
import type { FormEvent } from "react";
import { Plus, Trash2, Link as LinkIcon, Image as ImageIcon } from "lucide-react";
import type { Project } from "../../types";

export default function AdminDashboard() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [newProject, setNewProject] = useState<Partial<Project>>({
    title: "",
    description: "",
    tags: [],
    image: "",
    link: "#"
  });

  const fetchData = async () => {
    const res = await fetch("/api/projects");
    const data = await res.json();
    setProjects(data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleAdd = async (e: FormEvent) => {
    e.preventDefault();
    const token = localStorage.getItem("adminToken");
    const res = await fetch("/api/projects", {
      method: "POST",
      headers: { 
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
      },
      body: JSON.stringify(newProject),
    });

    if (res.ok) {
      setNewProject({ title: "", description: "", tags: [], image: "", link: "#" });
      fetchData();
    }
  };

  const handleDelete = async (id: string) => {
    const token = localStorage.getItem("adminToken");
    const res = await fetch(`/api/projects/${id}`, {
      method: "DELETE",
      headers: { "Authorization": `Bearer ${token}` }
    });
    if (res.ok) fetchData();
  };

  return (
    <div className="space-y-12">
      <header>
        <h1 className="text-4xl font-bold uppercase tracking-tighter">Project Management</h1>
        <p className="text-secondary mt-2">Add or remove items from your portfolio showcase.</p>
      </header>

      {/* Add Form */}
      <section className="bg-item-hover p-8 rounded-2xl border border-border-subtle">
        <form onSubmit={handleAdd} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="space-y-1">
              <label className="text-[10px] font-bold uppercase tracking-widest text-secondary">Project Title</label>
              <input
                required
                className="w-full bg-bg border border-border-subtle p-3 rounded-xl outline-none focus:border-ink"
                value={newProject.title}
                onChange={e => setNewProject({...newProject, title: e.target.value})}
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold uppercase tracking-widest text-secondary">Description</label>
              <textarea
                required
                className="w-full bg-bg border border-border-subtle p-3 rounded-xl outline-none focus:border-ink resize-none"
                rows={3}
                value={newProject.description}
                onChange={e => setNewProject({...newProject, description: e.target.value})}
              />
            </div>
          </div>
          <div className="space-y-4">
            <div className="space-y-1">
              <label className="text-[10px] font-bold uppercase tracking-widest text-secondary">High-Res Image URL</label>
              <div className="flex items-center gap-2">
                <ImageIcon className="w-4 h-4 text-muted" />
                <input
                  required
                  className="w-full bg-bg border border-border-subtle p-3 rounded-xl outline-none focus:border-ink"
                  value={newProject.image}
                  onChange={e => setNewProject({...newProject, image: e.target.value})}
                  placeholder="https://images.unsplash.com/..."
                />
              </div>
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold uppercase tracking-widest text-secondary">Tags (Comma separated)</label>
              <input
                required
                className="w-full bg-bg border border-border-subtle p-3 rounded-xl outline-none focus:border-ink"
                value={newProject.tags?.join(", ")}
                onChange={e => setNewProject({...newProject, tags: e.target.value.split(",").map(t => t.trim())})}
                placeholder="React, Node.js, Design"
              />
            </div>
          </div>
          <div className="md:col-span-2">
            <button className="w-full border border-accent-red text-accent-red p-4 rounded-xl font-bold uppercase tracking-widest flex items-center justify-center">
              Add Project
            </button>
          </div>
        </form>
      </section>

      {/* Projects List */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map(project => (
          <div key={project.id} className="bg-bg border border-border-subtle rounded-2xl overflow-hidden group">
            <div className="aspect-video relative overflow-hidden bg-item-hover">
              <img src={project.image} alt={project.title} className="w-full h-full object-cover grayscale opacity-50 transition-all group-hover:grayscale-0 group-hover:opacity-100" />
              <button 
                onClick={() => handleDelete(project.id)}
                className="absolute top-3 right-3 border border-accent-red text-accent-red bg-bg/80 p-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
              >
                Delete
              </button>
            </div>
            <div className="p-4">
              <h3 className="font-bold uppercase tracking-tight">{project.title}</h3>
              <p className="text-xs text-secondary line-clamp-2 mt-1">{project.description}</p>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
