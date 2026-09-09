"use client";

import { useState } from "react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import { Menu, X, MessageCircle } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const navLinks = [
  { label: "Neden KUZUFIX", href: "/#neden" },
  { label: "Hikayemiz", href: "/#hikaye" },
  { label: "Sistem", href: "/#sistem" },
  { label: "Tesis", href: "/#tesis" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    setScrolled(y > 56);
  });

  return (
    <motion.header
      initial={false}
      animate={
        scrolled
          ? { backdropFilter: "blur(24px) saturate(200%)" }
          : { backdropFilter: "blur(0px) saturate(100%)" }
      }
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "glass-dark py-3.5 shadow-[0_1px_0_rgba(255,255,255,0.055),0_4px_40px_rgba(0,0,0,0.6)]"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="group inline-flex items-center shrink-0">
          <Image
            src="/images/logo-transparent.png"
            alt="KUZUFIX"
            width={220}
            height={52}
            className="h-[52px] w-auto transition-opacity duration-300 group-hover:opacity-75"
            priority
          />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`
                relative text-[13px] tracking-[0.02em] transition-colors duration-300
                after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-0
                after:bg-brand after:transition-all after:duration-400
                hover:after:w-full
                ${scrolled ? "text-zinc-400 hover:text-white" : "text-zinc-300/80 hover:text-white"}
              `}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="https://wa.me/905304865898"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-3 rounded-xl glass border border-white/10 text-[13px] font-semibold text-zinc-300 tracking-[0.02em] hover:text-white hover:border-brand/30 transition-all duration-300"
          >
            <MessageCircle size={15} className="text-brand" />
            0530 486 58 98
          </a>
          <a
            href="https://portal.kuzufix.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-5 py-3 rounded-xl glass border border-white/10 text-[13px] font-semibold text-zinc-300 tracking-[0.04em] uppercase hover:text-white hover:border-white/20 transition-all duration-300"
          >
            Portal Girişi
          </a>
          <a
            href="/satis"
            className="btn-primary inline-flex items-center px-7 py-3 rounded-xl bg-brand text-[14px] font-semibold text-white tracking-[0.01em]"
          >
            Damızlık Satışları
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-white/5 transition-all duration-200"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Menü"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={menuOpen ? "close" : "open"}
              initial={{ opacity: 0, rotate: -15, scale: 0.8 }}
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              exit={{ opacity: 0, rotate: 15, scale: 0.8 }}
              transition={{ duration: 0.2 }}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </motion.span>
          </AnimatePresence>
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden overflow-hidden border-t border-white/[0.055]"
            style={{ background: "rgba(16,10,5,0.95)", backdropFilter: "blur(24px)" }}
          >
            <div className="px-6 py-7 flex flex-col gap-5">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06, duration: 0.3 }}
                  className="text-zinc-400 hover:text-white text-[15px] py-0.5 transition-colors duration-200"
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.a
                href="https://wa.me/905304865898"
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: navLinks.length * 0.06, duration: 0.3 }}
                className="mt-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl glass border border-white/10 text-[13px] font-semibold text-zinc-300"
                onClick={() => setMenuOpen(false)}
              >
                <MessageCircle size={15} className="text-brand" />
                0530 486 58 98
              </motion.a>
              <motion.a
                href="/satis"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: navLinks.length * 0.06 + 0.05, duration: 0.3 }}
                className="px-5 py-3.5 rounded-xl bg-brand text-[13px] font-semibold text-white text-center"
                onClick={() => setMenuOpen(false)}
              >
                Damızlık Satışları
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
