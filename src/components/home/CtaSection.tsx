import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, MessageCircle, ChevronRight } from "lucide-react";

// Simulasi terjemahan/context
const t = (key) => {
  const translations = {
    "hero.cta": "Booking Sekarang",
    "common.learnMore": "Lihat Fasilitas"
  };
  return translations[key] || key;
};

export default function CtaSection() {
  const whatsappNumber = "6281234567890"; // Sesuaikan nomor Anda
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=Halo%20Saiga%20Stable,%20saya%20tertarik%20untuk%20mencoba%20pengalaman%20berkuda.`;

  return (
    <section className="py-24 px-6 md:px-8 bg-[#050a06] overflow-hidden font-sans">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative bg-[#0a1a0f] rounded-[3rem] p-12 md:p-20 overflow-hidden shadow-2xl shadow-black/50 border border-emerald-900/30"
        >
          {/* Decorative circles - Dipertahankan sesuai snippet awal namun disesuaikan warnanya */}
          <div className="absolute top-1/2 -translate-y-1/2 right-1/4 w-64 h-64 rounded-full bg-emerald-500/5 blur-[80px]" />
          <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full bg-emerald-900/20 blur-[60px]" />
          
          {/* Grid overlay - Tekstur khas Saiga Stable */}
          <div className="absolute inset-0 opacity-10 pointer-events-none" style={{
            backgroundImage: "linear-gradient(rgba(34,197,94,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(34,197,94,0.2) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }} />

          <div className="relative z-10 text-center flex flex-col items-center">
            {/* Tagline */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 text-emerald-400 text-[10px] font-bold uppercase tracking-[0.2em] mb-8 border border-emerald-500/20"
            >
              Exclusive Invitation
            </motion.div>

            {/* Judul Utama - Font Modern & Bold */}
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="text-4xl md:text-6xl font-black mb-8 leading-[1.1] text-white tracking-tighter"
            >
              Siap untuk Pengalaman<br />
              <span className="text-emerald-500">Berkuda Terbaik?</span>
            </motion.h2>

            {/* Deskripsi */}
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="text-slate-400 mb-12 max-w-xl mx-auto text-lg md:text-xl leading-relaxed font-light"
            >
              Bergabunglah dengan <span className="text-white font-bold">500+ rider</span> yang telah mempercayakan pengalaman berkuda mereka bersama kami.
            </motion.p>

            {/* Tombol Aksi */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-5 w-full sm:w-auto"
            >
              {/* WhatsApp Button */}
              <a 
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="group w-full sm:w-auto inline-flex items-center justify-center px-10 py-5 bg-emerald-500 hover:bg-emerald-400 text-[#0a1a0f] font-black rounded-2xl transition-all shadow-xl shadow-emerald-500/20 active:scale-95"
              >
                {t("hero.cta")} 
                <MessageCircle className="ml-2 h-5 w-5 fill-current" />
              </a>

              {/* Outline Button */}
              <a 
                href="/stable"
                className="group w-full sm:w-auto inline-flex items-center justify-center px-10 py-5 border border-slate-700 text-slate-300 hover:text-white hover:bg-white/5 font-bold rounded-2xl transition-all backdrop-blur-sm"
              >
                {t("common.learnMore")}
                <ChevronRight className="ml-1 h-4 w-4 opacity-50 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
              </a>
            </motion.div>

          </div>
        </motion.div>
      </div>
    </section>
  );
}