import { useState, useEffect } from "react";
import type { FormEvent } from "react";
import { Save, Globe, Mail, MapPin, User, Zap, Plus, Trash2 } from "lucide-react";
import type { SiteConfig, SocialLink } from "../../types";

export default function AdminSettings() {
  const [config, setConfig] = useState<SiteConfig | null>(null);
  const [saving, setSaving] = useState(false);

  const fetchData = async () => {
    const res = await fetch("/api/config");
    const data = await res.json();
    setConfig(data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    if (!config) return;
    
    setSaving(true);
    const token = localStorage.getItem("adminToken");
    const res = await fetch("/api/config", {
      method: "POST",
      headers: { 
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
      },
      body: JSON.stringify(config),
    });

    if (res.ok) {
      alert("Settings updated successfully!");
    }
    setSaving(false);
  };

  const addSocial = () => {
    if (!config) return;
    setConfig({
      ...config,
      socialLinks: [...config.socialLinks, { label: "New Link", url: "#" }]
    });
  };

  const removeSocial = (index: number) => {
    if (!config) return;
    const newLinks = [...config.socialLinks];
    newLinks.splice(index, 1);
    setConfig({ ...config, socialLinks: newLinks });
  };

  const updateSocial = (index: number, field: keyof SocialLink, value: string) => {
    if (!config) return;
    const newLinks = [...config.socialLinks];
    newLinks[index] = { ...newLinks[index], [field]: value };
    setConfig({ ...config, socialLinks: newLinks });
  };

  if (!config) return null;

  return (
    <div className="space-y-12">
      <header>
        <h1 className="text-4xl font-bold uppercase tracking-tighter">System Configuration</h1>
        <p className="text-secondary mt-2">Adjust global identity, status, and social endpoints.</p>
      </header>

      <section className="bg-item-hover p-8 rounded-2xl border border-border-subtle max-w-4xl">
        <form onSubmit={handleSave} className="space-y-8">
          <div className="flex items-center justify-between p-4 bg-bg rounded-xl border border-border-subtle">
            <div className="space-y-1">
              <label className="text-xs font-bold uppercase tracking-widest">Available for Hire</label>
              <p className="text-[10px] text-secondary uppercase">Toggle the active status dot and messaging.</p>
            </div>
            <button
              type="button"
              onClick={() => setConfig({ ...config, availableForHire: !config.availableForHire })}
              className={`w-12 h-6 rounded-full transition-all duration-300 flex items-center p-1 ${config.availableForHire ? "bg-[#22c55e] justify-end" : "bg-muted justify-start"}`}
            >
              <div className="w-4 h-4 rounded-full bg-white shadow-sm" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-secondary flex items-center gap-2">
                <User className="w-3 h-3" /> Identity Name
              </label>
              <input
                className="w-full bg-bg border border-border-subtle p-3 rounded-xl outline-none focus:border-ink"
                value={config.name}
                onChange={e => setConfig({...config, name: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-secondary flex items-center gap-2">
                <Zap className="w-3 h-3" /> Hero Highlight
              </label>
              <input
                className="w-full bg-bg border border-border-subtle p-3 rounded-xl outline-none focus:border-ink"
                value={config.heroHighlight}
                onChange={e => setConfig({...config, heroHighlight: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-secondary flex items-center gap-2">
                <Mail className="w-3 h-3" /> Contact Email
              </label>
              <input
                type="email"
                className="w-full bg-bg border border-border-subtle p-3 rounded-xl outline-none focus:border-ink"
                value={config.email}
                onChange={e => setConfig({...config, email: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-secondary flex items-center gap-2">
                <MapPin className="w-3 h-3" /> Location Coordinates
              </label>
              <input
                className="w-full bg-bg border border-border-subtle p-3 rounded-xl outline-none focus:border-ink"
                value={config.location}
                onChange={e => setConfig({...config, location: e.target.value})}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-secondary flex items-center gap-2">
              <Globe className="w-3 h-3" /> Global Bio / Description
            </label>
            <textarea
              className="w-full bg-bg border border-border-subtle p-4 rounded-xl outline-none focus:border-ink font-sans resize-none"
              rows={2}
              value={config.bio}
              onChange={e => setConfig({...config, bio: e.target.value})}
            />
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-secondary flex items-center gap-2">
              <Globe className="w-3 h-3" /> About Me Section
            </label>
            <textarea
              className="w-full bg-bg border border-border-subtle p-4 rounded-xl outline-none focus:border-ink font-sans resize-none"
              rows={6}
              value={config.aboutText}
              onChange={e => setConfig({...config, aboutText: e.target.value})}
            />
          </div>

          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <label className="text-[10px] font-bold uppercase tracking-widest text-secondary uppercase">Social Linkage</label>
              <button 
                type="button"
                onClick={addSocial}
                className="text-[10px] font-bold uppercase tracking-widest p-2 border border-border-subtle rounded-lg hover:border-ink transition-colors"
              >
                Add Link
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {config.socialLinks.map((link, index) => (
                <div key={index} className="flex items-center gap-2 bg-bg p-4 rounded-xl border border-border-subtle">
                  <div className="flex-1 space-y-2">
                    <input 
                      className="w-full bg-transparent border-b border-border-subtle p-1 outline-none focus:border-ink text-xs font-bold uppercase"
                      value={link.label}
                      onChange={e => updateSocial(index, 'label', e.target.value)}
                      placeholder="Label"
                    />
                    <input 
                      className="w-full bg-transparent p-1 outline-none text-[10px] text-secondary"
                      value={link.url}
                      onChange={e => updateSocial(index, 'url', e.target.value)}
                      placeholder="URL"
                    />
                  </div>
                  <button 
                    type="button"
                    onClick={() => removeSocial(index)}
                    className="p-2 text-accent-red hover:bg-accent-red/10 rounded-lg transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <button 
            disabled={saving}
            className="w-full md:w-auto px-12 border border-accent-red text-accent-red p-4 rounded-xl font-bold uppercase tracking-widest flex items-center justify-center transition-opacity disabled:opacity-50"
          >
            {saving ? "Saving..." : "Save Configuration"}
          </button>
        </form>
      </section>
    </div>
  );
}
