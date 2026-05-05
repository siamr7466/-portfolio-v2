import { useEffect, useState } from "react";
import type { SiteConfig } from "../types";

export default function Footer() {
  const [config, setConfig] = useState<SiteConfig | null>(null);

  useEffect(() => {
    fetch("/api/config")
      .then(res => res.json())
      .then(data => setConfig(data));
  }, []);

  return (
    <footer className="py-20 px-6 md:px-12 border-t border-border-subtle bg-bg">
      <div className="max-w-7xl w-full mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
        <div className="flex flex-col md:flex-row gap-6 md:gap-8 items-center text-center md:text-left">
          <div className="flex items-center gap-2">
            <div className={`w-2 h-2 ${config?.availableForHire ? "bg-[#22c55e]" : "bg-muted"} rounded-full ${config?.availableForHire ? "animate-pulse shadow-[0_0_8px_#22c55e]" : ""} transition-all duration-500`}></div>
            <span className="text-[10px] font-mono text-secondary uppercase tracking-widest">
              {config?.availableForHire ? "System Status: Optimal" : "System Status: Idle"}
            </span>
          </div>
          <span className="text-[10px] font-mono text-muted tracking-widest uppercase">{config?.location || "Loading..."}</span>
        </div>
        
        <div className="flex gap-8">
          {config?.socialLinks.map((link) => (
            <a 
              key={link.label} 
              href={link.url} 
              className="text-[10px] font-bold uppercase tracking-widest border-b border-transparent hover:border-ink transition-all"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
