"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { fadeUp, viewportOnce } from "@/lib/animations";

const navLinks = [
  { label: "Neden KUZUFIX", href: "#neden" },
  { label: "Hikayemiz", href: "#hikaye" },
  { label: "Sistem", href: "#sistem" },
  { label: "Tesis", href: "#tesis" },
  { label: "SSS", href: "#sss" },
  { label: "İletişim", href: "#iletisim" },
];

export default function Footer() {
  return (
    <footer className="relative bg-[#0b0905] border-t border-white/[0.06] overflow-hidden">
      {/* ── Background image ── */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/bg-hikaye.jpg"
          alt=""
          fill
          className="object-cover object-top"
          quality={60}
        />
        <div
          className="absolute inset-0"
          style={{ background: "rgba(11,9,5,0.88)" }}
        />
      </div>

      <div className="relative z-[1] max-w-7xl mx-auto px-6 lg:px-8 pt-16 pb-10">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid md:grid-cols-3 gap-12 md:gap-10 pb-12"
        >
          {/* Brand */}
          <div>
            <Link href="/" className="group inline-flex items-center mb-6">
              <Image
                src="/images/logo-transparent.png"
                alt="KUZUFIX"
                width={148}
                height={32}
                className="h-8 w-auto transition-opacity duration-300 group-hover:opacity-60"
              />
            </Link>
            <p className="text-[13px] text-zinc-400 leading-[1.8] max-w-[240px]">
              Güven, planlı üretimle başlar.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-[11px] font-semibold text-zinc-400 tracking-[0.14em] uppercase mb-6">
              Navigasyon
            </h4>
            <ul className="flex flex-col gap-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[13px] text-zinc-400 hover:text-white transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-[11px] font-semibold text-zinc-400 tracking-[0.14em] uppercase mb-6">
              İletişim
            </h4>
            <ul className="flex flex-col gap-2.5">
              <li className="text-[13px] text-zinc-400">Sadece WhatsApp — 0530 486 58 98</li>
              <li className="text-[13px] text-zinc-400">Ankara Gölbaşı Hacımuratlı Mahallesi</li>
              <li className="mt-5">
                <a
                  href="#iletisim"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-white/[0.1] text-[13px] text-zinc-400 hover:text-white hover:border-white/20 transition-all duration-300"
                >
                  İletişime Geç
                </a>
              </li>
            </ul>
          </div>
        </motion.div>

        {/* Divider */}
        <div className="divider mb-7" />

        {/* Bottom */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-[12px] text-zinc-500">
            © {new Date().getFullYear()} KUZUFIX. Tüm hakları saklıdır.
          </p>
          <p className="text-[12px] text-zinc-500">
            Kapalı üretim sistemi · Bilimsel sürü yönetimi · Belgelenebilir süreçler
          </p>
        </div>
      </div>
    </footer>

  );
}
