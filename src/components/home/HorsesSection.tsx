import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import emojiHorse from "@/assets/emoji-horse.png";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5 } }),
};

const horses = [
  { name: "Sakura", breed: "Arabian", desc: "Lincah & bersahabat, cocok untuk pemula" },
  { name: "Thunder", breed: "Thoroughbred", desc: "Kuat & bertenaga, untuk pengalaman seru" },
  { name: "Bella", breed: "Paint Horse", desc: "Tenang & sabar, favorit anak-anak" },
  { name: "Storm", breed: "Warmblood", desc: "Atletis & terlatih, level menengah-lanjut" },
  { name: "Coco", breed: "Pony", desc: "Kecil & jinak, sangat cocok untuk anak kecil" },
];

export default function HorsesSection() {
  return (
    <section className="py-24 px-6 md:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-14">
          <motion.span variants={fadeUp} custom={0} className="inline-block text-primary font-semibold text-sm uppercase tracking-wider mb-3">
            Our Horses
          </motion.span>
          <motion.h2 variants={fadeUp} custom={1} className="text-3xl md:text-4xl font-extrabold mb-4">
            Kenali Kuda-Kuda Kami
          </motion.h2>
          <motion.p variants={fadeUp} custom={2} className="text-muted-foreground max-w-lg mx-auto">
            Pilih teman berkuda yang paling cocok untuk pengalaman Anda
          </motion.p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5 mb-10">
          {horses.map((horse, i) => (
            <motion.div key={i} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={i} variants={fadeUp}
              className="group cursor-pointer">
              <div className="bg-card rounded-3xl p-6 text-center h-full border border-border/30 hover:border-primary/30 hover:-translate-y-2 transition-all duration-300">
                <div className="w-20 h-20 mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <img src={emojiHorse} alt={horse.name} className="w-full h-full object-contain drop-shadow-lg" loading="lazy" />
                </div>
                <h3 className="font-bold text-lg">{horse.name}</h3>
                <p className="text-xs text-primary font-semibold mb-1">{horse.breed}</p>
                <p className="text-xs text-muted-foreground leading-relaxed">{horse.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center">
          <Button variant="hero" size="lg" asChild>
            <Link to="/booking">Booking Sekarang <ArrowRight className="ml-2 h-4 w-4" /></Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
