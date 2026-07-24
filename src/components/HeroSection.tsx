"use client";

import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
} from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import Image from "next/image";
import { useRef, useEffect } from "react";
import { heroReveal, easeOut } from "@/lib/animations";

export default function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollY } = useScroll();

  /* Scroll parallax */
  const rawY = useTransform(scrollY, [0, 700], [0, 130]);
  const parallaxY = useSpring(rawY, { stiffness: 55, damping: 22, mass: 0.6 });

  /* Scroll fade-out for content */
  const contentOpacity = useTransform(scrollY, [0, 400], [1, 0]);

  /* Mouse parallax — horizontal only */
  const mouseX = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 35, damping: 22 });

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const handleMouse = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      mouseX.set(((e.clientX - rect.left) / rect.width - 0.5) * 8);
    };
    el.addEventListener("mousemove", handleMouse);
    return () => el.removeEventListener("mousemove", handleMouse);
  }, [mouseX]);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-end md:items-center overflow-hidden"
    >
      {/* ── Background image ── */}
      <motion.div
        className="absolute inset-0 z-0"
        style={{ y: parallaxY, x: springX, scale: 1.14 }}
      >
        <Image
          src="/images/heroson.png"
          alt="KUZUFIX Modern Koyunculuk Tesisi"
          fill
          className="object-cover object-center"
          priority
          quality={80}
        />
      </motion.div>

      {/* ── Gradient layers ── */}
      {/* Top vignette */}
      <div className="absolute inset-0 z-[1] bg-gradient-to-b from-black/50 via-transparent to-transparent" />
      {/* Left light */}
      <div className="absolute inset-0 z-[1] bg-gradient-to-r from-black/60 via-black/20 to-transparent" />
      {/* Bottom fade to page bg */}
      <div className="absolute inset-0 z-[1] bg-gradient-to-t from-[#150e07] via-[#150e07]/40 to-transparent" />
      {/* Subtle brand ambient light */}
      <div className="absolute bottom-0 left-0 z-[1] w-[600px] h-[400px] pointer-events-none"
        style={{ background: "radial-gradient(ellipse at 20% 100%, rgba(249,115,22,0.06) 0%, transparent 70%)" }}
      />

      {/* ── Content ── */}
      <motion.div
        style={{ opacity: contentOpacity }}
        className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-8 pt-40 pb-28 md:pt-32 md:pb-32"
      >
        <div className="max-w-[640px]">

          {/* Badge */}
          <motion.div {...heroReveal(0)} className="mb-10">
            <span className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full glass border border-brand/22 text-brand text-[11px] font-medium tracking-[0.16em] uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-brand animate-pulse" />
              Kapalı Sistem Üretim Tesisi
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h1 {...heroReveal(0.12)}
            className="text-[clamp(2.75rem,6vw,5.25rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-white mb-7"
          >
            Modern Koyunculuk,
            <br />
            <span className="text-brand">Güvenle Başlar.</span>
          </motion.h1>

          {/* Body */}
          <motion.p {...heroReveal(0.24)}
            className="text-[17px] md:text-[18px] text-zinc-300 leading-[1.75] mb-12 max-w-[500px]"
          >
            Verimli ırk, planlı üretim sistemi ve kendi geliştirdiğimiz yazılımla
            kayıt altına alınan belgelenebilir süreçlerle modern koyunculuğu
            standart hale getiren bir üretim markasıdır.
          </motion.p>

          {/* CTAs */}
          <motion.div {...heroReveal(0.36)} className="flex flex-col sm:flex-row gap-3.5">
            <a
              href="#sistem"
              className="btn-primary group inline-flex items-center justify-center gap-2 px-7 py-[14px] rounded-xl bg-brand text-white font-semibold text-[15px]"
            >
              Sistemimizi İnceleyin
              <ArrowRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>
            <a
              href="#tesis"
              className="btn-secondary inline-flex items-center justify-center px-7 py-[14px] rounded-xl glass border border-white/10 text-white font-semibold text-[15px] hover:bg-white/7 hover:border-white/18"
            >
              Tesis Hakkında Bilgi Alın
            </a>
          </motion.div>
        </div>
      </motion.div>

      {/* ── Scroll cue ── */}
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
  );
}
