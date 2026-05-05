import { useEffect, useState } from "react";
import { motion } from "motion/react";
import type { Project } from "../types";

export default function Projects() {
  const [projects, setProjects] = useState<Project[]>([]);

  useEffect(() => {
    fetch("/api/projects")
      .then((res) => res.json())
      .then((data) => setProjects(data))
      .catch((err) => console.error("Failed to fetch projects:", err));
  }, []);

  return (
    <section id="work" className="py-24 md:py-40 px-6 md:px-12">
      <div className="max-w-7xl w-full mx-auto">
        <header className="mb-12 md:mb-20 flex flex-col md:flex-row justify-between items-start md:items-end border-b border-border-subtle pb-8 gap-4">
          <h2 className="text-4xl md:text-6xl font-medium uppercase tracking-tighter">Recent Labs</h2>
          <span className="text-[10px] md:text-xs font-mono text-muted uppercase tracking-[0.2em]">/ Collection 2026</span>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group border border-border-subtle p-8 hover:bg-item-hover transition-all cursor-pointer relative flex flex-col"
            >
              <div className="absolute top-6 right-8 text-[10px] font-mono text-muted">
                0{index + 1} / PROJ
              </div>
              
              <div className="aspect-video w-full mb-8 overflow-hidden bg-item-hover rounded-sm">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500"
                />
              </div>

              <h3 className="text-2xl font-bold mb-3 uppercase tracking-tight">{project.title}</h3>
              <p className="text-secondary text-sm mb-6 leading-relaxed flex-1">
                {project.description}
              </p>
              
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span 
                    key={tag} 
                    className="text-[10px] px-3 py-1 rounded-full uppercase tracking-widest font-bold border border-accent-red text-accent-red group-hover:bg-accent-red group-hover:text-bg transition-all duration-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
