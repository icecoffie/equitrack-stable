import { motion } from "framer-motion";
import emojiStar from "@/assets/emoji-star.png";

const testimonials = [
  { name: "Rina Sari", role: "Pecinta Kuda", text: "Pengalaman berkuda di Saiga Stable luar biasa! Kuda-kudanya terawat dengan baik dan instrukturnya sangat profesional.", rating: 5 },
  { name: "Ahmad Fauzi", role: "Parent", text: "Anak saya sangat senang belajar panahan di sini. Fasilitas lengkap dan lingkungan yang aman untuk anak-anak.", rating: 5 },
  { name: "Diana Putri", role: "Regular Rider", text: "Booking online-nya sangat mudah dan cepat. Kuda Sakura favorit anak saya. Recommended banget!", rating: 5 },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5 } }),
};

export default function TestimonialsSection() {
  return (
    <section className="py-24 px-6 md:px-8 relative">
      <div className="absolute inset-0 gradient-green-glow pointer-events-none" />
      <div className="max-w-7xl mx-auto relative">
        {/* Large featured testimonial */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="max-w-4xl">
            <p className="text-2xl md:text-4xl lg:text-5xl font-extrabold leading-tight">
              "SAIGA STABLE'S <span className="text-primary">INNOVATIVE</span> SOLUTIONS HAVE TRANSFORMED OUR APPROACH TO EQUESTRIAN TRAINING, MAKING A <span className="text-primary">TANGIBLE IMPACT</span> IN OUR COMMUNITY."
            </p>
            <div className="mt-8 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-sm">R</div>
              <div>
                <p className="font-semibold text-sm">Rina Sari</p>
                <p className="text-xs text-muted-foreground">Pecinta Kuda</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Smaller testimonial cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div key={i} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={i} variants={fadeUp}>
              <div className="bg-card rounded-3xl p-7 h-full border border-border/30 hover:border-primary/30 transition-all duration-300">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <img key={j} src={emojiStar} alt="star" className="h-5 w-5" loading="lazy" />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed mb-6">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-sm">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold text-sm">{t.name}</p>
                    <p className="text-xs text-muted-foreground">{t.role}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
