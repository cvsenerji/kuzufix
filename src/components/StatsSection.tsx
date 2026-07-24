"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { fadeUp, viewportOnce, easeOut } from "@/lib/animations";

function useCounter(target: number, duration: number, start: boolean) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    const t0 = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - t0) / (duration * 1000), 1);
      const eased = 1 - Math.pow(1 - p, 4); // quartic ease-out
      setCount(Math.floor(eased * target));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [start, target, duration]);
  return count;
}

const stats = [
  { value: 900, suffix: "+", label: "Anaç Koyun Kapasitesi" },
  { value: 6,   suffix: " Ay", label: "Min. Damızlık Satış Yaşı" },
  { value: 365, suffix: "",    label: "Gün Kesintisiz Üretim" },
  { value: 100, suffix: "%",  label: "Yerli & Gerçek Tesis" },
];

function StatCard({ stat, delay }: { stat: typeof stats[0]; delay: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const count = useCounter(stat.value, 2.4, inView);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={viewportOnce}
      transition={{ delay, duration: 0.9, ease: easeOut }}
      className="text-center px-8 py-16"
    >
      <div className="text-[48px] sm:text-[56px] md:text-[68px] font-semibold text-white tracking-[-0.03em] tabular-nums leading-none">
        {count}
        <span className="text-brand">{stat.suffix}</span>
      </div>
      <div className="text-[11px] text-zinc-600 mt-4 tracking-[0.14em] uppercase font-medium">
        {stat.label}
      </div>
    </motion.div>
  );
}

export default function StatsSection() {
  return (
    <section className="relative py-0 bg-[#150e07] border-t border-white/[0.055] overflow-hidden">
      {/* Large center ambient */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse at 50% 50%, rgba(249,115,22,0.05) 0%, transparent 55%)" }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="text-center pt-10 mb-4"
        >
          <p className="label">Sayılarla KUZUFIX</p>
        </motion.div>

        <div
          className="grid grid-cols-2 md:grid-cols-4 mb-0"
          style={{
            borderRadius: "16px",
            overflow: "hidden",
            border: "1px solid rgba(255,255,255,0.055)",
            background: "#1a1009",
            boxShadow: "0 0 0 1px rgba(0,0,0,0.5)",
            marginBottom: "2.5rem",
          }}
        >
          {stats.map((stat, i) => (
            <div
              key={i}
              className={`${i > 0 ? "border-l border-white/[0.055]" : ""} ${i > 1 ? "max-md:border-t max-md:border-white/[0.055]" : ""}`}
            >
              <StatCard stat={stat} delay={i * 0.14} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
