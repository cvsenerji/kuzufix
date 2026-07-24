"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { CheckCircle } from "lucide-react";
import {
  fadeUp,
  slideLeft,
  slideRight,
  staggerContainer,
  staggerItem,
  viewportOnce,
} from "@/lib/animations";

const features = [
  "Kapalı sistem padok teknolojisi",
  "Plastik ızgara zemin — hijyen öncelikli",
  "Kontrollü doğum ve bakım alanları",
  "Modern otomatik yemleme sistemi",
  "Düzenli veteriner sağlık protokolleri",
  "Veriye dayalı performans takibi",
  "Optimum havalandırma ve iklim kontrolü",
];

export default function FacilitySection() {
  return (
    <section
      id="tesis"
      className="relative py-24 md:py-32 bg-[#150e07] border-t border-white/[0.055] overflow-hidden"
    >
      <div
        className="absolute top-1/2 right-0 w-[600px] h-[600px] pointer-events-none -translate-y-1/2"
        style={{ background: "radial-gradient(ellipse at 80% 50%, rgba(249,115,22,0.04) 0%, transparent 65%)" }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mb-14 md:mb-16"
        >
          <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-brand mb-4">
            Tesisimiz
          </p>
          <h2 className="text-4xl sm:text-5xl md:text-7xl font-semibold leading-[1.04] tracking-[-0.03em] text-white">
            Yapı Sağlamsa,
            <br />
            <span className="text-zinc-500 font-medium">Hayvan Sağlamdır.</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            variants={slideLeft}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="relative rounded-3xl overflow-hidden"
            style={{ aspectRatio: "4/3" }}
          >
            <Image
              src="/images/icmekan.png"
              alt="KUZUFIX iç mekan tesis"
              fill
              className="object-cover transition-transform duration-700 hover:scale-[1.03]"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <div className="glass rounded-2xl px-5 py-4">
                <p className="text-[13px] text-zinc-300 leading-relaxed">
                  Kapalı sistem padok yapısı — hijyen ve iklim kontrol altında.
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            variants={slideRight}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            <p className="text-[16px] text-zinc-500 leading-[1.8] mb-9">
              900 anaç kapasiteli kapalı üretim sistemi. Her bölüm belirli bir
              işlev, her işlev belirli bir sonuç için tasarlanmıştır.
            </p>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="flex flex-col gap-3"
            >
              {features.map((f, i) => (
                <motion.div
                  key={i}
                  variants={staggerItem}
                  className="flex items-start gap-3.5 group"
                >
                  <CheckCircle
                    size={15}
                    className="text-brand/60 mt-[3px] shrink-0 group-hover:text-brand transition-colors duration-300"
                  />
                  <span className="text-zinc-500 text-[14px] leading-relaxed group-hover:text-zinc-300 transition-colors duration-300">
                    {f}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
