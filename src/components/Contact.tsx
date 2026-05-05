import { useState } from "react";
import type { FormEvent } from "react";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

export default function Contact() {
  const [formState, setFormState] = useState<"idle" | "sending" | "success">("idle");
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFormState("sending");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setFormState("success");
        setFormData({ name: "", email: "", message: "" });
        setTimeout(() => setFormState("idle"), 5000);
      }
    } catch (err) {
      console.error("Submission error:", err);
      setFormState("idle");
    }
  };

  return (
    <section id="contact" className="py-24 md:py-40 px-6 md:px-12 border-t border-border-subtle bg-bg">
      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20">
        <div>
          <span className="text-xs font-bold tracking-[0.2em] uppercase text-secondary mb-8 block">
            03 / Pipeline
          </span>
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold uppercase tracking-tighter leading-[0.9] mb-8 md:mb-12">
            Initiate<br />
            <span className="text-secondary">Communication.</span>
          </h2>
          <p className="text-base md:text-lg text-secondary max-w-md leading-relaxed">
            Architecting solutions requires precision. Reach out to discuss 
            technical requirements or creative partnerships.
          </p>
        </div>

        <div>
          <form onSubmit={handleSubmit} className="space-y-8 md:space-y-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
              <div className="flex flex-col gap-3 md:gap-4 border-b border-border-subtle pb-4 focus-within:border-ink transition-colors">
                <label className="text-[10px] uppercase tracking-widest text-secondary font-bold">Identity</label>
                <input
                  required
                  type="text"
                  placeholder="Full Name"
                  className="bg-transparent border-none outline-none text-lg md:text-xl placeholder:text-muted w-full"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
              <div className="flex flex-col gap-3 md:gap-4 border-b border-border-subtle pb-4 focus-within:border-ink transition-colors">
                <label className="text-[10px] uppercase tracking-widest text-secondary font-bold">Endpoint</label>
                <input
                  required
                  type="email"
                  placeholder="Email Address"
                  className="bg-transparent border-none outline-none text-lg md:text-xl placeholder:text-muted w-full"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
            </div>
            <div className="flex flex-col gap-3 md:gap-4 border-b border-border-subtle pb-4 focus-within:border-ink transition-colors">
              <label className="text-[10px] uppercase tracking-widest text-secondary font-bold">Payload</label>
              <textarea
                required
                rows={4}
                placeholder="Message content..."
                className="bg-transparent border-none outline-none text-lg md:text-xl placeholder:text-muted w-full resize-none font-sans"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              />
            </div>

            <motion.button
              disabled={formState !== "idle"}
              whileHover={{ x: 10 }}
              className="flex items-center gap-4 text-lg md:text-xl font-bold uppercase tracking-tight group disabled:opacity-50"
            >
              {formState === "sending" ? "Transmitting..." : formState === "success" ? "Received." : "Send Transmission"}
              {formState === "idle" && <ArrowRight className="w-8 h-8 text-ink group-hover:translate-x-2 transition-transform" />}
            </motion.button>
          </form>
        </div>
      </div>
    </section>
  );
}
