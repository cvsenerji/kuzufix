"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Grid3x3, Baby, Utensils, Wind, Sparkles } from "lucide-react";
import { fadeUp, slideLeft, staggerContainer, staggerItem, viewportOnce } from "@/lib/animations";

const systems = [
  {
    icon: Grid3x3,
    title: "Kontrollü Sürü Yönetimi",
    desc: "Sürü grupları planlı şekilde ayrılır, her padok bağımsız izlenir. Hayvanlar arası geçiş yapısal olarak kontrol altındadır.",
  },
  {
    icon: Baby,
    title: "Güvenli Doğum Alanları",
    desc: "Anne ve kuzu için ayrılmış, hijyenik doğum bölmeleri. Doğum sonrası bakım protokolleri kayıp oranını belirgin düşürür.",
  },
  {
    icon: Utensils,
    title: "Planlı Besleme",
    desc: "Yaş ve ihtiyaca göre formüle edilmiş rasyon. Otomatik yemleme altyapısı ve düzenli yem analizi standart uygulamadır.",
  },
  {
    icon: Wind,
    title: "Dengeli İklim Ortamı",
    desc: "Kapalı mimari sıcaklık ve nem dengesini korur. Çevresel stres kontrol altındadır, sürü performansını doğrudan etkiler.",
  },
  {
    icon: Sparkles,
    title: "Standart Hijyen Protokolü",
    desc: "Düzenli dezenfeksiyon, ziyaretçi biyogüvenlik kuralları ve periyodik sağlık taramaları üretim sürecinin ayrılmaz parçasıdır.",
  },
];

export default function SystemSection() {
  return (
    <section id="sistem" className="relative py-14 md:py-20 bg-[#150e07] border-t border-white/[0.055] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mb-12 md:mb-14"
        >
          <p className="label mb-5">Sistemimiz</p>
          <h2 className="text-5xl sm:text-6xl md:text-7xl font-semibold leading-[1.04] tracking-[-0.03em] text-white">
            Her Bölümün <span className="text-zinc-500 font-medium">Bir Amacı Var.</span>
          </h2>
          <p className="text-[16px] text-zinc-400 mt-6 max-w-md leading-[1.8]">
            Tesisteki her alan, hayvan sağlığını korumak ve üretim sürecini
            kontrollü hale getirmek için tasarlanmıştır.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Sticky image */}
          <motion.div
            variants={slideLeft}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="lg:col-span-5"
          >
            <div className="relative aspect-[3/4] rounded-3xl overflow-hidden photo-hover lg:sticky lg:top-28">
              <Image
                src="/images/2kuzu.png"
                alt="KUZUFIX kuzular"
                fill
                className="object-cover"
              />
            </div>
          </motion.div>

          {/* Cards */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="lg:col-span-7 flex flex-col gap-3.5"
          >
            {systems.map((sys, i) => {
              const Icon = sys.icon;
              return (
                <motion.div
                  key={i}
                  variants={staggerItem}
                  className="card-hover group glass rounded-2xl p-6 flex gap-5 hover:border-brand/18 hover:bg-white/[0.04]"
                >
                  <div className="w-10 h-10 rounded-xl bg-brand/8 flex items-center justify-center shrink-0 group-hover:bg-brand/15 transition-colors duration-300 mt-0.5">
                    <Icon size={17} className="text-brand/75 group-hover:text-brand transition-colors duration-300" />
                  </div>
                  <div>
                    <h3 className="text-[15px] font-semibold text-white mb-2 tracking-[-0.01em]">
                      {sys.title}
                    </h3>
                    <p className="text-zinc-400 text-[13px] leading-[1.75] group-hover:text-zinc-300 transition-colors duration-300">
                      {sys.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
