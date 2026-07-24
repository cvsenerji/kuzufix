"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import {
  ShieldCheck, Leaf, Microscope, Baby, BarChart3, Users,
} from "lucide-react";
import { fadeUp, staggerContainer, staggerItem, viewportOnce } from "@/lib/animations";

const advantages = [
  {
    icon: ShieldCheck,
    title: "Her Hayvan Kayıt Altındadır",
    desc: "Kendi geliştirdiğimiz yazılım sayesinde her hayvanın sağlık geçmişi ve üretim süreci bireysel olarak kayıt altındadır. Satışta tüm kayıtlar alıcıya teslim edilir.",
  },
  {
    icon: Leaf,
    title: "Kontrollü Üretim Ortamı",
    desc: "Kapalı sistem tesis yapısı, sürü sağlığını korumaya yönelik planlanmıştır. Dış kaynaklı riskler yapısal olarak engellenir.",
  },
  {
    icon: Baby,
    title: "Yüksek İkizlik Oranı",
    desc: "Planlı üretim sistemimiz sayesinde sürüdeki ikizlik oranı ortalamanın belirgin üzerinde seyreder. İkizlik, karlılığı doğrudan artıran ve öncelikle hedeflediğimiz üretim göstergesidir.",
  },
  {
    icon: Microscope,
    title: "Planlı Üretim Sistemi",
    desc: "Her koşulma ve doğum döngüsü önceden planlanır. Rastlantıya bırakılmayan bir süreç, öngörülebilir ve tekrarlanabilir sonuçlar üretir.",
  },
  {
    icon: BarChart3,
    title: "Veriye Dayalı Yönetim",
    desc: "Üretim kararları gözleme değil, kayıtlı verilere dayanır. Sürü performansı izlenebilir ve öngörülebilirdir.",
  },
  {
    icon: Users,
    title: "Uzun Vadeli Yaklaşım",
    desc: "Amacımız yalnızca satmak değil, güvenilir üretim standardı kurmaktır. Bu fark her süreçte hissedilir.",
  },
];

export default function WhyKuzufix() {
  return (
    <section id="neden" className="relative py-14 md:py-20 bg-[#100c06] border-t border-white/[0.08] overflow-hidden">
      {/* ── Background image ── */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/bg-hikaye.jpg"
          alt=""
          fill
          className="object-cover object-center"
          quality={75}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(16,12,6,0.55) 0%, rgba(16,12,6,0.65) 100%)",
          }}
        />
      </div>

      {/* Radial center glow */}
      <div className="absolute inset-0 pointer-events-none z-[1]"
        style={{ background: "radial-gradient(ellipse at 50% 40%, rgba(249,115,22,0.08) 0%, transparent 55%)" }}
      />

      <div className="relative z-[2] max-w-7xl mx-auto px-6 lg:px-8">

        {/* Header */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="text-center mb-12 md:mb-16"
        >
          <p className="label mb-5">Neden KUZUFIX</p>
          <h2 className="text-5xl sm:text-6xl md:text-7xl font-semibold leading-[1.04] tracking-[-0.03em] text-white mx-auto">
            Sistem Varsa,
            <br />
            <span className="text-zinc-500 font-medium">Şans Gerekmez.</span>
          </h2>
          <p className="text-[16px] text-zinc-400 mt-6 max-w-lg mx-auto leading-[1.8]">
            Yüksek ikizlik oranı kaza eseri değildir; planlı koşulma, doğru altyapı
            ve disiplinli veri takibinin doğal sonucudur.
          </p>
        </motion.div>

        {/* Cards */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {advantages.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={i}
                variants={staggerItem}
                className="card-hover group glass rounded-2xl p-8 hover:border-brand/20 hover:bg-white/[0.04]"
              >
                <div className="w-11 h-11 rounded-2xl bg-brand/8 flex items-center justify-center mb-6 group-hover:bg-brand/15 transition-colors duration-300">
                  <Icon size={19} className="text-brand/75 group-hover:text-brand transition-colors duration-300" />
                </div>
                <h3 className="text-[16px] font-semibold text-white mb-3 tracking-[-0.01em]">
                  {item.title}
                </h3>
                <p className="text-zinc-300 text-[14px] leading-[1.75] group-hover:text-white transition-colors duration-300">
                  {item.desc}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
