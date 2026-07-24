"use client";

import { motion } from "framer-motion";
import { fadeUp, viewportOnce } from "@/lib/animations";

export default function ManifestoSection() {
  return (
    <section className="relative py-14 md:py-20 bg-[#150e07] border-t border-white/[0.055] overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 50% 50%, rgba(249,115,22,0.04) 0%, transparent 65%)",
        }}
      />
      <div className="relative z-10 max-w-3xl mx-auto px-6 lg:px-8 text-center">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <p className="label mb-8">Biz Neye İnanıyoruz?</p>
          <p className="text-[clamp(1.6rem,3.2vw,2.4rem)] font-medium leading-[1.6] tracking-[-0.02em] text-white/90">
            Hayvancılık yalnızca üretmek değildir.
          </p>
          <p className="text-[clamp(1.6rem,3.2vw,2.4rem)] font-medium leading-[1.6] tracking-[-0.02em] text-zinc-500 mt-3">
            Güvenilir üretim, kayıtlı süreçler ve doğru sistemlerle
            sürdürülebilir hale gelir.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
