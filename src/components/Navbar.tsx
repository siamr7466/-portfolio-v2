import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X } from "lucide-react";
import type { SiteConfig } from "../types";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [config, setConfig] = useState<SiteConfig | null>(null);

  useEffect(() => {
    fetch("/api/config")
      .then(res => res.json())
      .then(data => setConfig(data));
  }, []);

  const menuItems = [
    { label: "Work", path: "/#work" },
    { label: "About", path: "/#about-me" },
    { label: "Exp", path: "/#experience" },
    { label: "Contact", path: "/#contact" }
  ];

  return (
    <>
      <motion.nav 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="fixed top-0 left-0 w-full z-50 px-6 md:px-12 py-6 md:py-8 bg-bg/80 backdrop-blur-md flex justify-between items-center border-b border-border-subtle"
      >
        <Link to="/" className="flex flex-col">
          <div className="flex items-center gap-2 mb-1">
            <span className={`w-2 h-2 rounded-full transition-all duration-500 ${config?.availableForHire ? "bg-[#22c55e] shadow-[0_0_8px_#22c55e] animate-pulse" : "bg-muted"}`} />
            <span className="text-[9px] md:text-[10px] font-bold tracking-[0.2em] uppercase text-secondary">
              Available for Hire
            </span>
          </div>
          <h1 className="text-xl md:text-2xl font-medium tracking-tight uppercase">
            {config?.name || "Loading..."}
          </h1>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-12 text-sm font-medium uppercase tracking-widest text-[11px]">
          {menuItems.map((item) => (
            <a
              key={item.label}
              href={item.path}
              className="hover:text-secondary transition-colors"
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden p-2 text-ink"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-bg md:hidden pt-32 px-6"
          >
            <div className="flex flex-col gap-8">
              {[...menuItems, { label: "Admin", path: "/admin/login" }].map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  {item.label === "Admin" ? (
                    <Link
                      to={item.path}
                      onClick={() => setIsOpen(false)}
                      className="text-4xl font-bold uppercase tracking-tighter"
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <a
                      href={item.path}
                      onClick={() => setIsOpen(false)}
                      className="text-4xl font-bold uppercase tracking-tighter"
                    >
                      {item.label}
                    </a>
                  )}
                </motion.div>
              ))}
            </div>
            
            <div className="mt-20 pt-12 border-t border-border-subtle flex flex-col gap-4">
              <span className="text-xs font-mono text-muted uppercase tracking-widest leading-loose">
                {config?.location}<br />
                {config?.email}
              </span>
              <div className="flex gap-4 mt-4">
                {config?.socialLinks.map(link => (
                  <a 
                    key={link.label} 
                    href={link.url} 
                    className="text-[10px] font-bold uppercase tracking-widest text-secondary hover:text-ink transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
