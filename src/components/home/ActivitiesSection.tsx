import { useLanguage } from "@/contexts/LanguageContext";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import iconRiding from "@/assets/icon-riding.png";
import iconArchery from "@/assets/icon-archery.png";
import iconHba from "@/assets/icon-hba.png";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.12, duration: 0.5 } }),
};

export default function ActivitiesSection() {
  const { t } = useLanguage();

  const activities = [
    { icon: iconRiding, title: t("booking.riding"), desc: "Nikmati pengalaman berkuda dengan kuda terlatih dan instruktur profesional.", path: "/booking", step: "STEP 1" },
    { icon: iconArchery, title: t("booking.archery"), desc: "Latih ketepatan dan fokus Anda dengan program panahan kami.", path: "/booking", step: "STEP 2" },
    { icon: iconHba, title: t("booking.hba"), desc: "Kombinasi unik berkuda sambil memanah — pengalaman tak terlupakan.", path: "/booking", step: "STEP 3" },
  ];

  return (
    <section className="py-24 px-6 md:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="flex flex-col md:flex-row md:items-end md:justify-between mb-14 gap-4">
          <div>
            <motion.span variants={fadeUp} custom={0} className="inline-block text-primary font-semibold text-sm uppercase tracking-wider mb-3">
              {t("section.booking.title")}
            </motion.span>
            <motion.h2 variants={fadeUp} custom={1} className="text-3xl md:text-4xl font-extrabold">
              {t("section.booking.desc")}
            </motion.h2>
          </div>
          <motion.p variants={fadeUp} custom={2} className="text-muted-foreground max-w-md text-sm">
            // SAIGA ACTIVITIES 2026
          </motion.p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {activities.map((a, i) => (
            <motion.div key={i} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={i} variants={fadeUp}>
              <Link to={a.path} className="block group h-full">
                <div className="relative bg-card rounded-3xl h-full border border-border/30 overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:border-primary/30">
                  {/* Step badge */}
                  <div className="absolute top-5 left-5">
                    <span className="px-3 py-1 rounded-full bg-primary text-primary-foreground text-xs font-bold">{a.step}</span>
                  </div>
                  <div className="pt-16 p-8">
                    <div className="w-20 h-20 mb-6 group-hover:scale-110 group-hover:-rotate-3 transition-all duration-300">
                      <img src={a.icon} alt={a.title} className="w-full h-full object-contain drop-shadow-lg" />
                    </div>
                    <h3 className="font-bold text-xl mb-3">{a.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-5">{a.desc}</p>
                    <span className="inline-flex items-center gap-1 text-primary text-sm font-semibold group-hover:gap-3 transition-all">
                      {a.title} <ArrowRight className="h-4 w-4" />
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
