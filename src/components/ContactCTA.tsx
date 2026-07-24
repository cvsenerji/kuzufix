"use client";

import { motion } from "framer-motion";
import { ArrowRight, Phone, Mail, MapPin } from "lucide-react";
import Image from "next/image";
import { fadeUp, viewportOnce } from "@/lib/animations";

export default function ContactCTA() {
  return (
    <section
      id="iletisim"
      className="relative py-14 md:py-20 bg-[#150e07] border-t border-white/[0.055] overflow-hidden"
    >
      {/* ── Background image ── */}
      <div className="absolute inset-0 z-0">
        <Image src="/images/bg-iletisim.jpg" alt="" fill className="object-cover object-center" quality={70} />
        <div className="absolute inset-0" style={{ background: "rgba(11,9,5,0.82)" }} />
      </div>

      <div
        className="absolute inset-0 pointer-events-none z-[1]"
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
            Stok, fiyatlandırma veya teslimat hakkında doğrudan iletişime geçin.
          </p>

          <div className="flex flex-col items-center gap-3 mb-8">
            <a
              href="tel:+90"
              className="group w-full max-w-sm flex items-center gap-4 glass rounded-2xl px-6 py-4 hover:border-brand/20 hover:bg-white/[0.04] transition-all duration-300"
            >
              <div className="w-10 h-10 rounded-xl bg-brand/8 flex items-center justify-center shrink-0 group-hover:bg-brand/15 transition-colors duration-300">
                <Phone
                  size={15}
                  className="text-brand/75 group-hover:text-brand transition-colors duration-300"
                />
              </div>
              <span className="text-[15px] text-zinc-300 group-hover:text-white transition-colors duration-300">
                +90 — Bize Ulaşın
              </span>
              <ArrowRight
                size={14}
                className="text-zinc-600 group-hover:text-brand ml-auto transition-all duration-300 group-hover:translate-x-0.5"
              />
            </a>

            <a
              href="mailto:info@kuzufix.com"
              className="group w-full max-w-sm flex items-center gap-4 glass rounded-2xl px-6 py-4 hover:border-brand/20 hover:bg-white/[0.04] transition-all duration-300"
            >
              <div className="w-10 h-10 rounded-xl bg-brand/8 flex items-center justify-center shrink-0 group-hover:bg-brand/15 transition-colors duration-300">
                <Mail
                  size={15}
                  className="text-brand/75 group-hover:text-brand transition-colors duration-300"
                />
              </div>
              <span className="text-[15px] text-zinc-300 group-hover:text-white transition-colors duration-300">
                info@kuzufix.com
              </span>
              <ArrowRight
                size={14}
                className="text-zinc-600 group-hover:text-brand ml-auto transition-all duration-300 group-hover:translate-x-0.5"
              />
            </a>

            <div className="w-full max-w-sm flex items-center gap-4 glass rounded-2xl px-6 py-4">
              <div className="w-10 h-10 rounded-xl bg-brand/8 flex items-center justify-center shrink-0">
                <MapPin size={15} className="text-brand/75" />
              </div>
              <span className="text-[15px] text-zinc-500">Tesis — Türkiye</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
