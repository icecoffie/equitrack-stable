import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useState } from "react";

export default function NewsletterSection() {
  const [email, setEmail] = useState("");

  return (
    <section className="py-20 px-6 md:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-card rounded-3xl border border-border/30 p-10 md:p-16 flex flex-col md:flex-row items-center justify-between gap-8"
        >
          <div>
            <h3 className="text-primary font-bold text-sm uppercase tracking-wider mb-2">Stay Informed</h3>
            <h2 className="text-2xl md:text-3xl font-extrabold">Stay Informed with Our Newsletter</h2>
          </div>
          <div className="w-full md:w-auto flex-shrink-0">
            <div className="flex items-center gap-2 border-b border-muted-foreground/30 pb-2">
              <input
                type="email"
                placeholder="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-transparent outline-none text-foreground placeholder:text-muted-foreground text-sm w-full md:w-64"
              />
              <button className="text-primary hover:text-primary/80 transition-colors">
                <ArrowRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
