import { motion } from "framer-motion";
import emojiStar from "@/assets/emoji-star.png";
import emojiShield from "@/assets/emoji-shield.png";
import emojiHorse from "@/assets/emoji-horse.png";
import emojiHeart from "@/assets/emoji-heart.png";
import emojiLeaf from "@/assets/emoji-leaf.png";
import emojiClock from "@/assets/emoji-clock.png";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.08, duration: 0.5 } }),
};

const reasons = [
  { img: emojiHorse, title: "Kuda Terlatih", desc: "Semua kuda kami dilatih oleh profesional dan sangat ramah." },
  { img: emojiShield, title: "Keamanan Utama", desc: "Standar keamanan tinggi dengan perlengkapan lengkap." },
  { img: emojiStar, title: "Instruktur Profesional", desc: "Tim instruktur bersertifikat dan berpengalaman." },
  { img: emojiClock, title: "Booking Mudah", desc: "Pesan jadwal latihan kapan saja secara online." },
  { img: emojiHeart, title: "Perawatan Terbaik", desc: "Kuda-kuda kami mendapatkan nutrisi dan perawatan premium." },
  { img: emojiLeaf, title: "Lingkungan Asri", desc: "Stable kami berada di lingkungan hijau dan asri." },
];

export default function WhyChooseSection() {
  return (
    <section className="py-24 px-6 md:px-8 relative">
      <div className="absolute inset-0 gradient-green-glow pointer-events-none" />
      <div className="max-w-7xl mx-auto relative">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-14">
          <motion.span variants={fadeUp} custom={0} className="inline-block text-primary font-semibold text-sm uppercase tracking-wider mb-3">
            Kenapa Saiga Stable?
          </motion.span>
          <motion.h2 variants={fadeUp} custom={1} className="text-3xl md:text-4xl font-extrabold mb-4">
            Pengalaman Berkuda Terbaik
          </motion.h2>
          <motion.p variants={fadeUp} custom={2} className="text-muted-foreground max-w-lg mx-auto">
            Kami berkomitmen memberikan pengalaman berkuda yang aman, menyenangkan, dan tak terlupakan
          </motion.p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {reasons.map((r, i) => (
            <motion.div key={i} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={i} variants={fadeUp}
              className="bg-card rounded-3xl p-7 border border-border/30 hover:border-primary/30 transition-all duration-300 group">
              <div className="w-14 h-14 mb-4 group-hover:scale-110 transition-transform duration-300">
                <img src={r.img} alt="" className="w-full h-full object-contain" loading="lazy" />
              </div>
              <h3 className="font-bold text-lg mb-2">{r.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{r.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
