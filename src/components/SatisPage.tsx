"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight, ChevronDown, Phone, Mail, MapPin } from "lucide-react";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { heroReveal, fadeUp, viewportOnce, easeOut } from "@/lib/animations";

type StockItem = {
  id: string;
  label: string;
  sublabel: string;
  count: number;
  notes: string;
};

type SalesData = {
  lastUpdated: string;
  season: string;
  available: boolean;
  stock: StockItem[];
};

function useCounter(target: number, duration: number, start: boolean) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    const t0 = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - t0) / (duration * 1000), 1);
      const eased = 1 - Math.pow(1 - p, 4);
      setCount(Math.floor(eased * target));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [start, target, duration]);
  return count;
}

const priceMap: Record<string, string> = {
  disi: "30.000",
  koc:  "35.000",
};

function StockCard({ item, delay }: { item: StockItem; delay: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const count = useCounter(item.count, 2.2, inView);
  const price = priceMap[item.id] ?? "—";

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={viewportOnce}
      transition={{ delay, duration: 0.95, ease: easeOut }}
      className="relative glass rounded-3xl overflow-hidden group hover:border-brand/20 transition-all duration-500"
    >
      <div
        className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: "radial-gradient(ellipse at 50% 0%, rgba(249,115,22,0.06) 0%, transparent 70%)" }}
      />

      {/* Header */}
      <div className="relative z-10 px-7 pt-7 pb-5 border-b border-white/[0.07] text-center">
        <h3 className="text-[13px] font-semibold text-zinc-400 tracking-[0.12em] uppercase">
          {item.label}
        </h3>
      </div>

      {/* Stock + Price */}
      <div className="relative z-10 flex divide-x divide-white/[0.07]">
        {/* Stock */}
        <div className="flex-1 px-6 py-7 text-center">
          <p className="text-[10px] text-zinc-700 tracking-[0.14em] uppercase mb-3">Mevcut Stok</p>
          <div className="text-[56px] sm:text-[68px] font-semibold text-[#16a34a] tracking-[-0.04em] tabular-nums leading-none mb-1">
            {count === 0 && item.count === 0
              ? <span className="text-zinc-600 text-[38px]">—</span>
              : count}
          </div>
          <p className="text-[11px] text-[#16a34a] tracking-[0.12em] uppercase font-medium">Baş</p>
        </div>

        {/* Price */}
        <div className="flex-1 px-6 py-7 text-center">
          <p className="text-[10px] text-zinc-700 tracking-[0.14em] uppercase mb-3">2026 Yılı Adet Fiyatı</p>
          <div className="text-[40px] sm:text-[50px] font-semibold text-white tracking-[-0.03em] leading-none mb-1">
            {price}&nbsp;<span className="text-brand text-[20px]">₺</span>
          </div>
          <p className="text-[11px] text-zinc-600 tracking-[0.06em]">KDV Dahil</p>
        </div>
      </div>

      {/* Footer */}
      <div className="relative z-10 px-7 pb-6 pt-4 border-t border-white/[0.07] flex items-center justify-between gap-3 flex-wrap">
        <p className="text-[11px] text-zinc-700 tracking-[0.06em]">{item.notes}</p>
        {item.count === 0 ? (
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-800/60 border border-white/[0.07]">
            <span className="w-1.5 h-1.5 rounded-full bg-zinc-500" />
            <span className="text-[10px] text-zinc-500 tracking-[0.1em] uppercase">Stok Tükendi</span>
          </div>
        ) : (
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand/8 border border-brand/20">
            <span className="w-1.5 h-1.5 rounded-full bg-brand animate-pulse" />
            <span className="text-[10px] text-brand tracking-[0.1em] uppercase font-medium">Satışa Hazır</span>
          </div>
        )}
      </div>
    </motion.div>
  );
}

export default function SatisPage() {
  const [data, setData] = useState<SalesData | null>(null);

  useEffect(() => {
    fetch("/sales.json?" + Date.now())
      .then((r) => r.json())
      .then(setData)
      .catch(console.error);
  }, []);

  const formatDate = (iso: string) => {
    try {
      return new Date(iso).toLocaleDateString("tr-TR", {
        day: "numeric",
        month: "long",
        year: "numeric",
      });
    } catch {
      return iso;
    }
  };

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
                  {data?.season ?? "Satış Dönemi"}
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
                Stok bilgileri anlık güncellenmektedir.
              </motion.p>

              {/* CTA */}
              <motion.div {...heroReveal(0.36)}>
                <a
                  href="#stok"
                  className="btn-primary group inline-flex items-center justify-center gap-2 px-7 py-[14px] rounded-xl bg-brand text-white font-semibold text-[15px]"
                >
                  Güncel Stoğu Gör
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

        {/* ── Stock Counters + Prices ── */}
        <section
          id="stok"
          className="relative py-16 md:py-20 bg-[#100c06] border-t border-white/[0.055] overflow-hidden"
        >
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse at 50% 50%, rgba(249,115,22,0.05) 0%, transparent 60%)",
            }}
          />
          <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="text-center mb-10 md:mb-12"
            >
              <p className="label mb-4">Güncel Stok</p>
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-semibold leading-[1.04] tracking-[-0.03em] text-white">
                Şu An
                <br />
                <span className="text-zinc-500 font-medium">Satışta</span>
              </h2>
              {data && !data.available && (
                <div className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-zinc-800/50 border border-white/[0.07]">
                  <span className="w-2 h-2 rounded-full bg-zinc-500" />
                  <span className="text-[12px] text-zinc-500 tracking-[0.1em] uppercase">
                    Satış dönemi şu an kapalı
                  </span>
                </div>
              )}
            </motion.div>

            {data ? (
              <div className="grid md:grid-cols-2 gap-4 max-w-3xl mx-auto">
                {data.stock.map((item, i) => (
                  <StockCard key={item.id} item={item} delay={i * 0.15} />
                ))}
              </div>
            ) : (
              <div className="grid md:grid-cols-2 gap-4 max-w-3xl mx-auto">
                {[0, 1].map((i) => (
                  <div
                    key={i}
                    className="glass rounded-3xl p-8 text-center animate-pulse"
                  >
                    <div className="h-4 bg-white/5 rounded-full w-24 mx-auto mb-6" />
                    <div className="h-16 bg-white/5 rounded-xl w-32 mx-auto mb-4" />
                    <div className="h-3 bg-white/5 rounded-full w-16 mx-auto" />
                  </div>
                ))}
              </div>
            )}

            {data && (
              <motion.p
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={viewportOnce}
                className="text-center text-[12px] text-zinc-700 mt-6 tracking-[0.06em]"
              >
                Son güncelleme: {formatDate(data.lastUpdated)}
              </motion.p>
            )}

          </div>
        </section>

        {/* ── Contact CTA ── */}
        <section className="relative py-14 md:py-20 bg-[#150e07] border-t border-white/[0.055] overflow-hidden">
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
                <span className="text-zinc-500 font-medium">Haberleşelim.</span>
              </h2>
              <p className="text-[16px] text-zinc-500 leading-[1.8] mb-12 max-w-lg mx-auto">
                Stok, fiyatlandırma veya teslimat hakkında doğrudan iletişime geçin.
              </p>

              <div className="flex flex-col items-center gap-3 mb-8">
                <a
                  href="tel:+90"
                  className="group w-full max-w-sm flex items-center gap-4 glass rounded-2xl px-6 py-4 hover:border-brand/20 hover:bg-white/[0.04] transition-all duration-300"
                >
                  <div className="w-10 h-10 rounded-xl bg-brand/8 flex items-center justify-center shrink-0 group-hover:bg-brand/15 transition-colors duration-300">
                    <Phone size={15} className="text-brand/75 group-hover:text-brand transition-colors duration-300" />
                  </div>
                  <span className="text-[15px] text-zinc-300 group-hover:text-white transition-colors duration-300">+90 — Bize Ulaşın</span>
                  <ArrowRight size={14} className="text-zinc-600 group-hover:text-brand ml-auto transition-all duration-300 group-hover:translate-x-0.5" />
                </a>

                <a
                  href="mailto:info@kuzufix.com"
                  className="group w-full max-w-sm flex items-center gap-4 glass rounded-2xl px-6 py-4 hover:border-brand/20 hover:bg-white/[0.04] transition-all duration-300"
                >
                  <div className="w-10 h-10 rounded-xl bg-brand/8 flex items-center justify-center shrink-0 group-hover:bg-brand/15 transition-colors duration-300">
                    <Mail size={15} className="text-brand/75 group-hover:text-brand transition-colors duration-300" />
                  </div>
                  <span className="text-[15px] text-zinc-300 group-hover:text-white transition-colors duration-300">info@kuzufix.com</span>
                  <ArrowRight size={14} className="text-zinc-600 group-hover:text-brand ml-auto transition-all duration-300 group-hover:translate-x-0.5" />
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
      </main>
      <Footer />
    </>
  );
}
