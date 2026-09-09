"use client";

import { motion } from "framer-motion";
import { ArrowRight, ChevronDown, MessageCircle, MapPin } from "lucide-react";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { heroReveal, fadeUp, viewportOnce, easeOut } from "@/lib/animations";

export default function SatisPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* ── Hero ── */}
        <section className="relative min-h-[88vh] flex items-center overflow-hidden">

          {/* Full-bleed background image */}
          <div className="absolute inset-0 z-0">
            <Image
              src="/images/satishero.png"
              alt="KUZUFIX Damızlık Satış"
              fill
              className="object-cover object-center"
              priority
              quality={80}
            />
          </div>

          {/* ── Gradient stack ──
              Layer 1: Primary left safety zone — 95% → transparent.
              Keeps the right side of the image visible while creating
              a clean, high-contrast text zone on the left.            */}
          <div
            className="absolute inset-0 z-[1]"
            style={{
              background:
                "linear-gradient(105deg, rgba(21,14,7,0.96) 0%, rgba(21,14,7,0.92) 22%, rgba(21,14,7,0.72) 45%, rgba(21,14,7,0.28) 68%, rgba(21,14,7,0.06) 88%, transparent 100%)",
            }}
          />

          {/* Layer 2: Subtle top vignette */}
          <div className="absolute inset-0 z-[1] bg-gradient-to-b from-black/45 via-transparent to-transparent" />

          {/* Layer 3: Bottom page integration */}
          <div
            className="absolute inset-0 z-[1]"
            style={{
              background:
                "linear-gradient(to top, #150e07 0%, rgba(21,14,7,0.45) 18%, transparent 40%)",
            }}
          />

          {/* Layer 4: Brand ambient glow */}
          <div
            className="absolute bottom-0 left-0 z-[1] w-[480px] h-[360px] pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse at 15% 100%, rgba(249,115,22,0.09) 0%, transparent 70%)",
            }}
          />

          {/* Content — safely constrained to left portion */}
          <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-8 pt-36 pb-24 md:pt-32 md:pb-28">
            <div className="max-w-[520px]">

              {/* Season badge */}
              <motion.div {...heroReveal(0)} className="mb-10">
                <span className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full glass border border-brand/22 text-brand text-[11px] font-medium tracking-[0.16em] uppercase">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand animate-pulse" />
                  Satış Dönemi
                </span>
              </motion.div>

              {/* Headline */}
              <motion.h1
                {...heroReveal(0.12)}
                className="text-[clamp(2.6rem,5.5vw,4.8rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-white mb-7"
              >
                Seçilmiş Hayvanlar.
                <br />
                <span className="text-brand">Belgeli Üretim.</span>
              </motion.h1>

              {/* Body */}
              <motion.p
                {...heroReveal(0.24)}
                className="text-[17px] text-zinc-300 leading-[1.75] mb-12 max-w-[460px]"
              >
                Yüksek ikizlik oranıyla öne çıkan verimli ırk, sağlık kontrolü
                tamamlanmış ve kendi yazılımımızla kayıt altındaki damızlık hayvanlar.
              </motion.p>

              {/* CTA */}
              <motion.div {...heroReveal(0.36)}>
                <a
                  href="#iletisim"
                  className="btn-primary group inline-flex items-center justify-center gap-2 px-7 py-[14px] rounded-xl bg-brand text-white font-semibold text-[15px]"
                >
                  Bize Ulaşın
                  <ArrowRight
                    size={16}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </a>
              </motion.div>
            </div>
          </div>

          {/* Scroll cue */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.8, duration: 1, ease: easeOut }}
            className="absolute bottom-9 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
          >
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
            >
              <ChevronDown size={16} className="text-zinc-600" />
            </motion.div>
          </motion.div>
        </section>

        {/* ── Contact CTA ── */}
        <section
          id="iletisim"
          className="relative py-14 md:py-20 bg-[#150e07] border-t border-white/[0.055] overflow-hidden"
        >
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse at 50% 100%, rgba(249,115,22,0.05) 0%, transparent 55%)",
            }}
          />
          <div className="relative z-10 max-w-2xl mx-auto px-6 lg:px-8 text-center">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
            >
              <p className="label mb-5">İletişim</p>
              <h2 className="text-5xl sm:text-6xl font-semibold leading-[1.04] tracking-[-0.03em] text-white mb-7">
                Hemen
                <br />
                <span className="text-zinc-400 font-medium">Haberleşelim.</span>
              </h2>
              <p className="text-[16px] text-zinc-300 leading-[1.8] mb-12 max-w-lg mx-auto">
                Güncel stok, fiyatlandırma veya teslimat hakkında doğrudan iletişime geçin.
              </p>

              <div className="flex flex-col items-center gap-3 mb-8">
                <a
                  href="https://wa.me/905304865898"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group w-full max-w-sm flex items-center gap-4 glass rounded-2xl px-6 py-4 hover:border-brand/20 hover:bg-white/[0.04] transition-all duration-300"
                >
                  <div className="w-10 h-10 rounded-xl bg-brand/8 flex items-center justify-center shrink-0 group-hover:bg-brand/15 transition-colors duration-300">
                    <MessageCircle size={15} className="text-brand/75 group-hover:text-brand transition-colors duration-300" />
                  </div>
                  <span className="text-[15px] text-zinc-300 group-hover:text-white transition-colors duration-300">Sadece WhatsApp — 0530 486 58 98</span>
                  <ArrowRight size={14} className="text-zinc-600 group-hover:text-brand ml-auto transition-all duration-300 group-hover:translate-x-0.5" />
                </a>

                <div className="w-full max-w-sm flex items-center gap-4 glass rounded-2xl px-6 py-4">
                  <div className="w-10 h-10 rounded-xl bg-brand/8 flex items-center justify-center shrink-0">
                    <MapPin size={15} className="text-brand/75" />
                  </div>
                  <span className="text-[15px] text-zinc-500">Ankara Gölbaşı Hacımuratlı Mahallesi</span>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
