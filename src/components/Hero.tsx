import { useEffect, useState } from "react";
import { motion } from "motion/react";
import type { SiteConfig } from "../types";

export default function Hero() {
  const [config, setConfig] = useState<SiteConfig | null>(null);

  useEffect(() => {
    fetch("/api/config")
      .then(res => res.json())
      .then(data => setConfig(data));
  }, []);

  if (!config) return <div className="min-h-screen" />;

  return (
    <section className="min-h-screen flex flex-col justify-center px-6 md:px-12 pt-32">
      <div className="max-w-7xl w-full mx-auto grid grid-cols-12 gap-8 md:gap-12">
        <div className="col-span-12 lg:col-span-9 flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <h2 className="text-[14vw] md:text-[12vw] lg:text-[110px] uppercase leading-[0.9] font-bold tracking-tighter mb-8 -ml-[0.05em]">
              {config.name.split(' ')[0]}<br />
              <span className="text-secondary">{config.heroHighlight}</span>
            </h2>
            <p className="max-w-lg text-base md:text-lg lg:text-xl text-secondary leading-relaxed">
              {config.bio}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
