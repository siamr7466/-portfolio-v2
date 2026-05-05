import { useEffect, useState } from "react";
import { motion } from "motion/react";
import type { SiteConfig } from "../types";

export default function About() {
  const [config, setConfig] = useState<SiteConfig | null>(null);

  useEffect(() => {
    fetch("/api/config")
      .then((res) => res.json())
      .then((data) => setConfig(data))
      .catch((err) => console.error("Failed to fetch config:", err));
  }, []);

  if (!config) return null;

  return (
    <section id="about-me" className="py-24 md:py-40 px-6 md:px-12 bg-bg">
      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 md:grid-cols-12 gap-12">
        <header className="md:col-span-12 mb-12 flex flex-col md:flex-row justify-between items-start md:items-end border-b border-border-subtle pb-8 gap-4">
          <h2 className="text-4xl md:text-6xl font-medium uppercase tracking-tighter">About Me</h2>
          <span className="text-[10px] md:text-xs font-mono text-muted uppercase tracking-[0.2em]">/ Identity & Mission</span>
        </header>

        <div className="md:col-span-12">
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-2xl md:text-4xl lg:text-5xl font-medium leading-tight tracking-tight text-secondary"
          >
            {config.aboutText}
          </motion.p>
        </div>
      </div>
    </section>
  );
}
