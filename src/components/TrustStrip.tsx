"use client";

import { motion } from "framer-motion";
import { staggerContainer, staggerItem, viewportOnce } from "@/lib/animations";

const items = [
  { value: "900+", label: "Anaç Kapasitesi" },
  { value: "5.000+", label: "Toplam Doğum" },
  { value: "Belgeli", label: "Sürü Takibi" },
  { value: "Bilimsel", label: "Yönetim Modeli" },
];

export default function TrustStrip() {
  return (
    <section className="relative bg-[#150e07] py-0 border-t border-b border-white/[0.055]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid grid-cols-2 md:grid-cols-4"
        >
          {items.map((item, i) => (
            <motion.div
              key={i}
              variants={staggerItem}
              className={`group py-8 px-8 flex flex-col items-center text-center gap-2 ${
                i > 0 ? "border-l border-white/[0.055]" : ""
              } ${i > 1 ? "max-md:border-t max-md:border-white/[0.055]" : ""}`}
            >
              <div className="text-[22px] md:text-[24px] font-semibold text-white tracking-tight leading-none">
                {item.value}
              </div>
              <div className="text-[11px] text-zinc-600 tracking-[0.14em] uppercase font-medium">
                {item.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
