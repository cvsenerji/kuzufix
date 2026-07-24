"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { heroReveal } from "@/lib/animations";

export default function PortalSection() {
  return (
    <section className="relative min-h-[88vh] flex items-center overflow-hidden border-t border-white/[0.055]">
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/robot.jpeg"
          alt="KUZUFIX Portal"
          fill
          className="object-cover object-center"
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
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-8 py-24 md:py-32">
        <div className="max-w-[560px]">
          <motion.div
            variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7 }}
            className="mb-10"
          >
            <span className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full glass border border-brand/22 text-brand text-[11px] font-medium tracking-[0.16em] uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-brand animate-pulse" />
              KUZUFIX Portal
            </span>
          </motion.div>

          <motion.h2
            {...heroReveal(0.1)}
            className="text-[clamp(2.4rem,5vw,4.4rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-white mb-7"
          >
            Sürünüzü Veriye
            <br />
            <span className="text-brand">Dönüştürün.</span>
          </motion.h2>

          <motion.p
            {...heroReveal(0.2)}
            className="text-[17px] text-zinc-300 leading-[1.75] mb-12 max-w-[480px]"
          >
            Kuzufix Portal, kapalı sistem koyunculukta verimi arttırmak,
            kuzu kayıplarını azaltmak ve işletmeleri daha karlı hale getirmek
            için geliştirilmiş bilgi teknoloji ve uygulama platformudur.
          </motion.p>

          <motion.div {...heroReveal(0.3)}>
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
    </section>
  );
}
