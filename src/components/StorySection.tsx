"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { fadeUp, staggerContainer, staggerItem, viewportOnce } from "@/lib/animations";


export default function StorySection() {
  return (
    <section
      id="hikaye"
      className="relative bg-[#1b1009] border-t border-white/[0.08] overflow-hidden"
    >
      {/* ── Background image — sabah güneşi mera ── */}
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
              "linear-gradient(to bottom, rgba(27,16,9,0.72) 0%, rgba(27,16,9,0.58) 40%, rgba(27,16,9,0.70) 100%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to right, rgba(27,16,9,0.92) 0%, rgba(27,16,9,0.78) 45%, rgba(27,16,9,0.35) 75%, rgba(27,16,9,0.08) 100%)",
          }}
        />
      </div>

      {/* Ambient glow */}
      <div
        className="absolute inset-0 pointer-events-none z-[1]"
        style={{
          background:
            "radial-gradient(ellipse at 18% 55%, rgba(249,115,22,0.06) 0%, transparent 50%)",
        }}
      />

      {/* ─── Split zone: text left · image right (desktop) ─── */}
      <div className="relative z-[2]">


        {/* Text content — left column */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-3xl pt-14 pb-14 md:py-20">

            {/* Heading */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="mb-12 md:mb-14"
            >
              <p className="label mb-5">Hikayemiz</p>
              <h2 className="text-5xl sm:text-6xl md:text-7xl font-semibold leading-[1.04] tracking-[-0.03em] text-white">
                Biz Bir Çiftlik Kurmadık.
                <br />
                <span className="text-zinc-500 font-medium">Bir Sistem Kurduk.</span>
              </h2>
            </motion.div>

            {/* Story paragraphs */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="flex flex-col gap-5"
            >
              <motion.p
                variants={staggerItem}
                className="text-[17px] text-zinc-400 leading-[1.85]"
              >
                KUZUFIX&apos;in hikâyesi, daha fazla hayvan satma hedefiyle değil;
                modern koyunculuğun nasıl yapılması gerektiğini öğrenme isteğiyle
                başladı.
              </motion.p>

              <motion.p
                variants={staggerItem}
                className="text-[16px] text-zinc-400 leading-[1.85]"
              >
                2020&apos;de ANOROM ırkıyla başladığımız bu yolda besleme
                modellerini test ettik, hatalardan öğrendik ve sürü yönetimini
                adım adım olgunlaştırdık. 2024&apos;te modern tesis altyapımızı
                tamamlayarak yüksek ikizlik oranıyla öne çıkan ANOROM sürümüzü
                bu sisteme taşıdık.
              </motion.p>

              <motion.p
                variants={staggerItem}
                className="text-[18px] text-white/80 font-medium leading-[1.75]"
              >
                Amacımız hiçbir zaman sürüyü kısa sürede büyütüp satış yapmak olmadı.
              </motion.p>

              <motion.p
                variants={staggerItem}
                className="text-[16px] text-zinc-400 leading-[1.85]"
              >
                Önceliğimiz; doğru hayvanı, doğru altyapıda, kendi geliştirdiğimiz
                yazılımla kayıt altına alınan izlenebilir süreçlerle yetiştiren
                sürdürülebilir bir üretim modeli kurmaktı. Bugün KUZUFIX, yıllar boyunca edinilen bilgi ve disiplinin
                oluşturduğu bir sistemdir — ve artık bu sistemi aynı standartlarla
                üreticilerle buluşturmaya hazırız.
              </motion.p>
            </motion.div>
          </div>
        </div>

      </div>

      {/* Manifesto bar */}
      <div className="relative z-[2] max-w-7xl mx-auto px-6 lg:px-8 pb-14 md:pb-20">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="glass rounded-2xl px-8 py-6 md:px-10 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-10 border-l-2 border-brand/30"
        >
          <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-brand shrink-0">
            Biz Neye İnanıyoruz?
          </p>
          <div className="w-px h-8 bg-white/[0.08] hidden sm:block shrink-0" />
          <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
            <span className="text-[15px] font-medium text-white/90 leading-relaxed">
              Hayvancılık yalnızca üretmek değildir.
            </span>
            <span className="hidden sm:block text-zinc-700">·</span>
            <span className="text-[15px] text-zinc-500 leading-relaxed">
              Güvenilir üretim, kayıtlı süreçler ve doğru sistemlerle sürdürülebilir hale gelir.
            </span>
          </div>
        </motion.div>
      </div>

    </section>
  );
}
