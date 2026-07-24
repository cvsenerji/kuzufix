"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { heroReveal, easeOut } from "@/lib/animations";

export default function PortalPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* ── Hero ── */}
        <section className="relative min-h-[88vh] flex items-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <Image
              src="/images/robot.jpeg"
              alt="KUZUFIX Portal"
              fill
              className="object-cover object-center"
              priority
              quality={80}
            />
          </div>

          {/* Gradient stack */}
          <div
            className="absolute inset-0 z-[1]"
            style={{
              background:
                "linear-gradient(105deg, rgba(11,9,5,0.96) 0%, rgba(11,9,5,0.90) 25%, rgba(11,9,5,0.65) 50%, rgba(11,9,5,0.25) 75%, transparent 100%)",
            }}
          />
          <div className="absolute inset-0 z-[1] bg-gradient-to-b from-black/40 via-transparent to-transparent" />
          <div
            className="absolute inset-0 z-[1]"
            style={{
              background:
                "linear-gradient(to top, #150e07 0%, rgba(21,14,7,0.40) 18%, transparent 40%)",
            }}
          />
          <div
            className="absolute bottom-0 left-0 z-[1] w-[480px] h-[360px] pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse at 15% 100%, rgba(249,115,22,0.09) 0%, transparent 70%)",
            }}
          />

          {/* Content */}
          <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-8 pt-36 pb-24 md:pt-32 md:pb-28">
            <div className="max-w-[560px]">
              <motion.div {...heroReveal(0)} className="mb-10">
                <span className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full glass border border-brand/22 text-brand text-[11px] font-medium tracking-[0.16em] uppercase">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand animate-pulse" />
                  KUZUFIX Portal
                </span>
              </motion.div>

              <motion.h1
                {...heroReveal(0.12)}
                className="text-[clamp(2.6rem,5.5vw,4.8rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-white mb-7"
              >
                Sürünüzü Veriye
                <br />
                <span className="text-brand">Dönüştürün.</span>
              </motion.h1>

              <motion.p
                {...heroReveal(0.24)}
                className="text-[17px] text-zinc-300 leading-[1.75] mb-12 max-w-[480px]"
              >
                Kuzufix Portal, kapalı sistem koyunculukta verimi arttırmak,
                kuzu kayıplarını azaltmak ve işletmeleri daha karlı hale getirmek
                için geliştirilmiş bilgi teknoloji ve uygulama platformudur.
              </motion.p>

              <motion.div {...heroReveal(0.36)}>
                <a
                  href="https://portal.kuzufix.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary group inline-flex items-center justify-center gap-2 px-7 py-[14px] rounded-xl bg-brand text-white font-semibold text-[15px]"
                >
                  Portal&apos;a Giriş Yap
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
            className="absolute bottom-9 left-1/2 -translate-x-1/2 z-10"
          >
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
              className="w-[1px] h-10 bg-gradient-to-b from-white/20 to-transparent mx-auto"
            />
          </motion.div>
        </section>
      </main>
      <Footer />
    </>
  );
}
