import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Search, ChevronRight } from "lucide-react";
import iconCalendar from "@/assets/icon-calendar.png";
import iconPeople from "@/assets/icon-people.png";
import iconRiding from "@/assets/icon-riding.png";

export default function BookingBar() {
  const { t } = useLanguage();

  const items = [
    { img: iconRiding, label: t("booking.activity"), sub: t("booking.activity.placeholder") },
    { img: iconCalendar, label: t("booking.date"), sub: t("booking.date.placeholder") },
    { img: iconPeople, label: t("booking.people"), sub: t("booking.people.placeholder") },
  ];

  return (
    <div className="max-w-5xl mx-auto px-6 md:px-8 relative z-10 -mt-2 mb-16">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.5 }}
        className="bg-card rounded-2xl border border-border/40 p-2 shadow-elevated"
      >
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-0">
          {items.map((item, i) => (
            <div key={i} className="flex items-center gap-3 px-5 py-4 border-b sm:border-b-0 sm:border-r border-border/30 last:border-0">
              <img src={item.img} alt="" className="w-11 h-11 shrink-0 drop-shadow-sm" />
              <div className="min-w-0">
                <p className="font-bold text-sm truncate">{item.label}</p>
                <p className="text-xs text-muted-foreground flex items-center gap-0.5 truncate">
                  {item.sub} <ChevronRight className="h-3 w-3 shrink-0" />
                </p>
              </div>
            </div>
          ))}
          <div className="flex items-center justify-center p-3">
            <Button variant="hero" size="lg" className="w-full sm:w-auto rounded-xl gap-2" asChild>
              <Link to="/booking"><Search className="h-5 w-5" /> {t("booking.search")}</Link>
            </Button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
