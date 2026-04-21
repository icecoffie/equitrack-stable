import { useLanguage } from "@/contexts/LanguageContext";
import { motion } from "framer-motion";
import { Clock, Phone, Mail, MapPin, ArrowRight } from "lucide-react";
import iconStable from "@/assets/icon-stable.png";
import emojiHorse from "@/assets/emoji-horse.png";
import emojiTarget from "@/assets/emoji-target.png";
import emojiLeaf from "@/assets/emoji-leaf.png";
import emojiCarrot from "@/assets/emoji-carrot.png";
import iconRiding from "@/assets/icon-riding.png";
import iconArchery from "@/assets/icon-archery.png";
import iconHba from "@/assets/icon-hba.png";
import emojiShield from "@/assets/emoji-shield.png";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const services = [
  { img: iconRiding, title: "Berkuda", desc: "Pengalaman berkuda profesional dengan kuda-kuda terlatih dan instruktur bersertifikat." },
  { img: iconArchery, title: "Panahan", desc: "Latihan panahan di arena profesional dengan peralatan standar internasional." },
  { img: iconHba, title: "Horseback Archery", desc: "Kombinasi unik berkuda dan memanah, seni bela diri tradisional yang menantang." },
];

const facilities = [
  { img: emojiHorse, label: "Kuda Terlatih" },
  { img: emojiTarget, label: "Arena Panahan" },
  { img: emojiLeaf, label: "Alam Asri" },
  { img: emojiCarrot, label: "Nutrisi Kuda" },
  { img: emojiShield, label: "Keamanan" },
];

export default function StablePage() {
  const { t } = useLanguage();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen">
      {/* Hero Section - Dark with green grid */}
      <section className="relative pt-24 pb-20 overflow-hidden" style={{ background: "linear-gradient(180deg, #0a1a0f 0%, #0d1f12 100%)" }}>
        {/* Grid pattern */}
        <div className="absolute inset-0 opacity-20" style={{
          backgroundImage: "linear-gradient(rgba(34,197,94,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(34,197,94,0.15) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }} />
        {/* Floating green squares */}
        <div className="absolute top-1/3 left-1/4 w-8 h-8 bg-emerald-500/20 rounded rotate-12 animate-pulse" />
        <div className="absolute top-1/2 right-1/3 w-6 h-6 bg-emerald-500/30 rounded rotate-45" />
        <div className="absolute bottom-1/4 left-1/2 w-10 h-10 bg-emerald-500/15 rounded -rotate-12" />
        {/* Green connecting lines */}
        <svg className="absolute bottom-0 left-0 w-full h-32 opacity-30" viewBox="0 0 1200 128" fill="none">
          <path d="M0 128 L300 80 L500 40 L700 60 L900 20 L1200 128" stroke="#22c55e" strokeWidth="2" fill="none" />
          <circle cx="500" cy="40" r="5" fill="#22c55e" />
          <circle cx="900" cy="20" r="5" fill="#22c55e" />
        </svg>

        <div className="relative z-10 max-w-5xl mx-auto px-10 text-center">
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
            <span className="inline-block px-4 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 text-xs font-semibold mb-8">
              Info Saiga Stable
            </span>
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-6">
            {t("section.stable.title")}
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="text-gray-400 max-w-lg mx-auto mb-10 text-base md:text-lg">
            {t("section.stable.desc")}
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
            className="flex justify-center gap-4 flex-wrap">
            <Button onClick={() => navigate("/booking")}
              className="rounded-full px-6 py-3 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold border-0">
              Booking Sekarang
            </Button>
            <Button variant="outline" onClick={() => navigate("/")}
              className="rounded-full px-6 py-3 border-gray-600 text-gray-300 hover:bg-white/5 hover:text-white">
              Kembali ke Home
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Stats Section - Light background with big numbers */}
      <section className="py-20 px-6" style={{ background: "#f8faf8" }}>
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {[
              { number: "5+", label: "Kuda terlatih profesional siap menemani aktivitas Anda." },
              { number: "98", sup: "%", label: "Tingkat kepuasan pelanggan kami di setiap sesi." },
              { number: "3", label: "Aktivitas utama: Berkuda, Panahan, dan Horseback Archery." },
            ].map((stat, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.15 }}
                className="relative">
                {i > 0 && <div className="hidden md:block absolute left-0 top-1/2 -translate-y-1/2 w-px h-16 border-l border-dashed border-gray-300" />}
                <div className="flex items-start justify-center mb-4">
                  <span className="text-6xl md:text-7xl font-extrabold text-gray-900 tracking-tight">{stat.number}</span>
                  {stat.sup && <span className="text-2xl md:text-3xl font-bold text-gray-900 mt-2">{stat.sup}</span>}
                </div>
                <p className="text-gray-500 text-sm max-w-[220px] mx-auto leading-relaxed">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section - Light background */}
      <section className="py-20 px-6" style={{ background: "#ffffff" }}>
        <div className="max-w-5xl mx-auto">
          <div className="mb-12">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-gray-500 text-sm">Kami menyediakan</span>
              <span className="inline-block px-3 py-1 rounded-full border border-gray-200 bg-gray-50 text-gray-700 text-xs font-semibold">Layanan</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">Aktivitas & Layanan<br />Saiga Stable</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {services.map((svc, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="bg-white border border-gray-100 rounded-2xl p-6 hover:shadow-lg hover:border-gray-200 transition-all group">
                <div className="flex items-center gap-1 text-gray-400 text-xs font-mono mb-4">
                  <span className="w-6 h-6 rounded bg-gray-100 flex items-center justify-center text-gray-500 font-bold text-xs">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <img src={svc.img} alt={svc.title} className="w-14 h-14 object-contain mb-4" />
                <h3 className="text-lg font-bold text-gray-900 mb-2">{svc.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed mb-4">{svc.desc}</p>
                <button className="flex items-center gap-1 text-xs font-semibold text-gray-700 hover:text-emerald-600 transition-colors uppercase tracking-wide">
                  Lihat Detail <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Info & Facilities - Light */}
      <section className="py-20 px-6" style={{ background: "#f8faf8" }}>
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact info */}
            <div>
              <span className="text-emerald-600 text-xs font-semibold uppercase tracking-wider mb-2 block">Informasi</span>
              <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-6">Hubungi Kami</h2>
              <div className="space-y-4">
                {[
                  { icon: Clock, label: "Jam Operasional", value: "Senin - Minggu: 08:00 - 17:00" },
                  { icon: Phone, label: "Telepon", value: "+62 812-3456-7890" },
                  { icon: Mail, label: "Email", value: "info@saigastable.com" },
                  { icon: MapPin, label: "Lokasi", value: "Bogor, Jawa Barat, Indonesia" },
                ].map((item, i) => (
                  <motion.div key={i} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                    className="flex items-center gap-4 p-4 rounded-xl bg-white border border-gray-100 hover:shadow-md transition-shadow">
                    <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center shrink-0">
                      <item.icon className="h-5 w-5 text-emerald-600" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-900">{item.label}</p>
                      <p className="text-xs text-gray-500">{item.value}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Facilities */}
            <div>
              <span className="text-emerald-600 text-xs font-semibold uppercase tracking-wider mb-2 block">Fasilitas</span>
              <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-6">Apa yang Kami Tawarkan</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {facilities.map((item, i) => (
                  <motion.div key={i} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }} transition={{ delay: i * 0.05 }}
                    className="aspect-square bg-white border border-gray-100 rounded-2xl flex flex-col items-center justify-center gap-3 hover:shadow-md hover:border-emerald-200 transition-all cursor-pointer p-4">
                    <img src={item.img} alt={item.label} className="w-14 h-14 object-contain" loading="lazy" />
                    <p className="text-xs font-semibold text-gray-600">{item.label}</p>
                  </motion.div>
                ))}
                {/* Stable icon */}
                <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }} transition={{ delay: 0.3 }}
                  className="aspect-square bg-emerald-500/5 border border-emerald-200 rounded-2xl flex flex-col items-center justify-center gap-3 cursor-pointer p-4">
                  <img src={iconStable} alt="Saiga Stable" className="w-14 h-14 object-contain" loading="lazy" />
                  <p className="text-xs font-semibold text-emerald-700">Saiga Stable</p>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
