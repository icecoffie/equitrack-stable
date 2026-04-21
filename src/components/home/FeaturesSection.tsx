import { useLanguage } from "@/contexts/LanguageContext";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import iconCharity from "@/assets/icon-charity.png";
import iconStable from "@/assets/icon-stable.png";
import emojiHorse from "@/assets/emoji-horse.png";
import emojiShield from "@/assets/emoji-shield.png";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5 } }),
};

export default function FeaturesSection() {
  const { t } = useLanguage();

  const features = [
    { icon: iconStable, title: "Tentang Stable", desc: "Kenali fasilitas, kuda-kuda, dan instruktur profesional kami lebih dekat.", path: "/stable" },
    { icon: iconCharity, title: "Donasi Wortel", desc: "Bantu kami merawat kuda-kuda di stable dengan donasi wortel.", path: "/charity" },
    { icon: emojiHorse, title: "Koleksi Kuda", desc: "Lihat dan pilih kuda favorit Anda untuk pengalaman berkuda terbaik.", path: "/booking" },
    { icon: emojiShield, title: "Keamanan Terjamin", desc: "Semua aktivitas dijamin aman dengan instruktur bersertifikat.", path: "/stable" },
  ];

  return (
    <section className="py-20 px-6 md:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="flex flex-col md:flex-row md:items-end md:justify-between mb-12 gap-4">
          <div>
            <motion.span variants={fadeUp} custom={0} className="inline-block text-primary font-semibold text-sm uppercase tracking-wider mb-3">
              Fitur Lengkap
            </motion.span>
            <motion.h2 variants={fadeUp} custom={1} className="text-3xl md:text-4xl font-extrabold">
              Semua yang Anda Butuhkan
            </motion.h2>
          </div>
          <motion.p variants={fadeUp} custom={2} className="text-muted-foreground max-w-md text-sm">
            Dari booking hingga charity — semua terintegrasi dalam satu platform
          </motion.p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((f, i) => (
            <motion.div
              key={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={i}
              variants={fadeUp}
              className={i < 2 ? "lg:col-span-2" : ""}
            >
              <Link to={f.path} className="block group h-full">
                <div className={`relative bg-card rounded-3xl h-full border border-border/30 overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:border-primary/30 ${i < 2 ? "p-8 md:p-10" : "p-7"}`}>
                  <div className="relative flex flex-col h-full">
                    <div className={`${i < 2 ? "w-20 h-20" : "w-16 h-16"} mb-5 group-hover:scale-110 transition-transform duration-300`}>
                      <img src={f.icon} alt={f.title} className="w-full h-full object-contain drop-shadow-md" loading="lazy" />
                    </div>
                    <h3 className={`font-bold mb-2 ${i < 2 ? "text-xl" : "text-lg"}`}>{f.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-1">{f.desc}</p>
                    <span className="inline-flex items-center gap-1 text-primary text-sm font-semibold group-hover:gap-3 transition-all">
                      Explore <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
