import { useEffect, useState } from "react";
import { motion } from "motion/react";
import type { Experience } from "../types";

export default function ExperienceSection() {
  const [experiences, setExperiences] = useState<Experience[]>([]);

  useEffect(() => {
    fetch("/api/experience")
      .then((res) => res.json())
      .then((data) => setExperiences(data))
      .catch((err) => console.error("Failed to fetch experience:", err));
  }, []);

  return (
    <section id="experience" className="py-24 md:py-40 px-6 md:px-12 bg-item-hover">
      <div className="max-w-7xl w-full mx-auto">
        <header className="mb-20 flex flex-col md:flex-row justify-between items-start md:items-end border-b border-border-subtle pb-8 gap-4">
          <h2 className="text-4xl md:text-6xl font-medium uppercase tracking-tighter">Work History</h2>
          <span className="text-[10px] md:text-xs font-mono text-muted uppercase tracking-[0.2em]">/ Professional Track</span>
        </header>

        <div className="space-y-12">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="grid grid-cols-1 md:grid-cols-12 gap-8 border-b border-border-subtle pb-12 last:border-0"
            >
              <div className="md:col-span-3">
                <span className="text-xs font-mono text-muted uppercase block mb-2">{exp.period}</span>
                <h3 className="text-xl font-bold uppercase tracking-tight">{exp.company}</h3>
              </div>
              <div className="md:col-span-9">
                <h4 className="text-lg font-medium text-secondary mb-4">{exp.role}</h4>
                <p className="text-lg text-secondary leading-relaxed max-w-3xl">
                  {exp.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
