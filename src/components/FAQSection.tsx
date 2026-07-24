"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import { fadeUp, staggerContainer, staggerItem, viewportOnce } from "@/lib/animations";

const faqs = [
  {
    q: "Kaç aylık kuzular satışa sunuluyor?",
    a: "KUZUFIX'te 6 aylık, sağlık kontrolünden geçmiş damızlık kuzular ve anaç koyunlar satışa sunulmaktadır. Tüm bireyler performans ve soy takibi yapılmış hayvanlardan oluşur.",
  },
  {
    q: "Hangi ırk koyunlar yetiştirilmektedir?",
    a: "Tesisimizde AnadoluRomanov ırkı yetiştirilmektedir. Romanov ırkı ile Türkiye'deki yerli Anadolu ırklarının melezlenmesinden elde edilen bu ırk; 1.8–2.2 ikiz doğurma oranı, yüksek et tutma kapasitesi ve ülke iklim şartlarına dayanıklılığıyla öne çıkar. Tüm hayvanlar TÜRKVET sistemine bireysel olarak kayıtlıdır.",
  },
  {
    q: "Nakliye imkânı sağlıyor musunuz?",
    a: "Alım miktarına ve mesafeye göre nakliye konusunda destek sağlanabilmektedir. Detaylı bilgi için iletişim formunu doldurabilirsiniz.",
  },
  {
    q: "Sağlık sertifikası veriliyor mu?",
    a: "Evet. Satışa sunulan tüm hayvanlar veteriner muayenesinden geçirilir, aşı ve sağlık kayıtları belgelenerek alıcıya teslim edilir.",
  },
  {
    q: "Tesisinizi ziyaret edebilir miyiz?",
    a: "Biyogüvenlik protokolleri çerçevesinde tesis ziyaretleri mümkündür. Lütfen önceden iletişime geçerek randevu alınız.",
  },
  {
    q: "Minimum alım adedi nedir?",
    a: "Minimum alım adedi talebin niteliğine göre değişmektedir. Bireysel ve toplu alımlar için ayrı koşullar uygulanır — iletişime geçiniz.",
  },
];

export default function FAQSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="sss" className="relative py-24 md:py-32 bg-[#100c06] border-t border-white/[0.055] overflow-hidden">
      <div className="max-w-2xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="text-center mb-12"
        >
          <p className="label mb-5">SSS</p>
          <h2 className="text-5xl sm:text-6xl md:text-7xl font-semibold leading-[1.04] tracking-[-0.03em] text-white">
            Merak
            <br />
            <span className="text-zinc-500 font-medium">Ettikleriniz</span>
          </h2>
          <p className="text-[15px] text-zinc-600 mt-5 leading-[1.8]">
            Satın alma sürecimiz ve tesisimiz hakkında en sık sorulan sorular.
          </p>
        </motion.div>

        {/* Accordion */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="flex flex-col"
        >
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              variants={staggerItem}
              className={`border-b ${i === 0 ? "border-t" : ""} border-white/[0.07]`}
            >
              <button
                className="w-full flex items-start justify-between gap-6 py-6 text-left group"
                onClick={() => setOpen(open === i ? null : i)}
              >
                <span className={`text-[15px] font-medium leading-relaxed transition-colors duration-250 ${
                  open === i ? "text-white" : "text-zinc-400 group-hover:text-zinc-200"
                }`}>
                  {faq.q}
                </span>
                <span className={`shrink-0 mt-0.5 w-6 h-6 rounded-full flex items-center justify-center transition-all duration-300 ${
                  open === i ? "bg-brand/15 rotate-45" : "bg-white/5"
                }`}>
                  <Plus size={12} className={`transition-colors duration-250 ${open === i ? "text-brand" : "text-zinc-500"}`} />
                </span>
              </button>

              <AnimatePresence>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="text-[14px] text-zinc-600 leading-[1.8] pb-6">
                      {faq.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
