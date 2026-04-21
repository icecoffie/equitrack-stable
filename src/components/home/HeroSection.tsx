import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import hero3d from "@/assets/hero-3d.png";
import emojiStar from "@/assets/emoji-star.png";
import emojiHorse from "@/assets/emoji-horse.png";
import emojiShield from "@/assets/emoji-shield.png";  

export default function HeroSection() {
  const { t } = useLanguage();

  return (
    <section className="relative pt-28 lg:pt-36 pb-20 overflow-hidden min-h-[95vh] flex items-center">
      {/* Green glow at bottom */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-primary/10 rounded-full blur-[120px]" />
        <div className="absolute top-1/3 left-[10%] w-64 h-64 bg-primary/5 rounded-full blur-[80px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-8 relative w-full">
        <div className="flex flex-col items-center text-center">
          {/* Badge */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-secondary border border-border/50 text-primary text-sm font-semibold">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              #1 Stable Booking Platform
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="mt-8 text-4xl md:text-6xl lg:text-7xl font-extrabold leading-[1.05] tracking-tight max-w-5xl uppercase"
          >
            <span className="text-gradient">Kelola Stable</span> Anda Lebih Mudah & Transformasi Pengalaman Berkuda.
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="mt-6 text-muted-foreground text-base md:text-lg leading-relaxed max-w-2xl"
          >
            {t("hero.subheadline")}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap items-center justify-center gap-4 mt-10"
          >
            <Button variant="hero" size="xl" asChild>
              <Link to="/booking">{t("hero.cta")} <ArrowRight className="ml-2 h-5 w-5" /></Link>
            </Button>
            <Button variant="outline" size="xl" className="rounded-full border-border hover:bg-secondary" asChild>
              <Link to="/stable">{t("common.learnMore")}</Link>
            </Button>
          </motion.div>

          {/* 3D Horse with floating badges */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.15, duration: 0.7, type: "spring", bounce: 0.25 }}
            className="relative mt-12"
          >
            <div className="absolute inset-0 w-full h-full rounded-full bg-primary/10 blur-[100px] scale-75" />
            <img
              src={hero3d}
              alt="Saiga Stable 3D Horse"
              className="relative w-56 md:w-72 lg:w-80 animate-float drop-shadow-2xl"
            />
            {/* ⭐ Top Rated */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-6 right-[-60px] md:right-[-40px] bg-card/90 backdrop-blur-sm rounded-2xl border border-border/50 px-4 py-3 flex items-center gap-2 shadow-elevated"
          >
            <img src={emojiStar} alt="star" className="w-8 h-8" />
            <div className="text-left">
              <p className="text-xs font-bold">Top Rated</p>
              <p className="text-[10px] text-muted-foreground">4.9/5 Stars</p>
            </div>
          </motion.div>

          {/* 🔐 Privacy / Secure */}
          <motion.div
            animate={{ y: [0, 20, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
            className="absolute top-20 right-[-80px] md:right-[-80px] bg-card/90 backdrop-blur-sm rounded-2xl border border-border/50 px-4 py-3 flex items-center gap-2 shadow-elevated"
          >
            <img src={emojiShield} alt="shield" className="w-8 h-8" />
            <div className="text-left">
              <p className="text-xs font-bold">Secure</p>
              <p className="text-[10px] text-muted-foreground">100% Safe</p>
            </div>
          </motion.div>

          {/* 🐎 Happy Riders */}
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1.2 }}
            className="absolute bottom-[-20px] left-[-60px] md:left-[-40px] bg-card/90 backdrop-blur-sm rounded-2xl border border-border/50 px-4 py-3 flex items-center gap-2 shadow-elevated"
          >
            <img src={emojiHorse} alt="horse" className="w-8 h-8" />
            <div className="text-left">
              <p className="text-xs font-bold">500+ Happy Riders</p>
              <p className="text-[10px] text-muted-foreground">Bergabung sekarang</p>
            </div>
          </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
