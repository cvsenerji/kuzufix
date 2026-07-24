"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Building2, ShieldCheck, Baby, Zap, Stethoscope, BarChart2, Wind } from "lucide-react";
import {
  fadeUp,
  staggerContainer,
  staggerItem,
  viewportOnce,
} from "@/lib/animations";

const features = [
  { label: "Kapalı sistem padok teknolojisi",        icon: Building2     },
  { label: "Plastik ızgara zemin — hijyen öncelikli", icon: ShieldCheck   },
  { label: "Kontrollü doğum ve bakım alanları",       icon: Baby          },
  { label: "Modern otomatik yemleme sistemi",          icon: Zap           },
  { label: "Düzenli veteriner sağlık protokolleri",   icon: Stethoscope   },
  { label: "Veriye dayalı performans takibi",          icon: BarChart2     },
  { label: "Optimum havalandırma ve iklim kontrolü",  icon: Wind          },
];

export default function GallerySection() {
  return (
    <section
      id="tesis"
      className="relative py-14 md:py-20 bg-[#150e07] border-t border-white/[0.055] overflow-hidden"
    >
      <span id="galeri" className="absolute -top-24" />

      {/* ── Background image ── */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/bg-hikaye.jpg"
          alt=""
          fill
          className="object-cover object-bottom"
          quality={75}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "rgba(21,14,7,0.60)",
          }}
        />
      </div>

      <div
        className="absolute top-1/2 right-0 w-[600px] h-[600px] pointer-events-none -translate-y-1/2 z-[1]"
        style={{
          background:
            "radial-gradient(ellipse at 80% 50%, rgba(249,115,22,0.04) 0%, transparent 65%)",
        }}
      />

      <div className="relative z-[2] max-w-7xl mx-auto px-6 lg:px-8">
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
            <span className="text-zinc-400 font-medium">Hayvan Sağlamdır.</span>
          </h2>
          <p className="text-[16px] text-zinc-400 mt-5 max-w-2xl leading-[1.8]">
            Planlı üretim ve yüksek ikizlik oranı için tasarlanmış kapalı sistem. Her bölüm belirli bir
            işlev, her işlev belirli bir sonuç için tasarlanmıştır.
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <motion.div
                key={i}
                variants={staggerItem}
                className={`glass rounded-2xl p-6 flex items-start gap-4 group card-hover hover:border-brand/20 hover:bg-white/[0.04]${
                  i === features.length - 1 ? " sm:col-span-2 lg:col-span-2" : ""
                }`}
              >
                <div className="w-8 h-8 rounded-xl bg-brand/8 flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-brand/15 transition-colors duration-300">
                  <Icon
                    size={14}
                    className="text-brand/70 group-hover:text-brand transition-colors duration-300"
                  />
                </div>
                <span className="text-[14px] text-zinc-400 leading-relaxed group-hover:text-zinc-300 transition-colors duration-300">
                  {f.label}
                </span>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
