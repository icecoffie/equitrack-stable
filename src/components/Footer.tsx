import { useLanguage } from "@/contexts/LanguageContext";
import { Link } from "react-router-dom";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="relative bg-background border-t border-border/30 overflow-hidden">
      {/* Green glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-8 py-16 relative">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-16">
          <div className="lg:col-span-2">
            <span className="text-xl font-bold italic text-foreground">Saiga Stable.</span>
            <p className="text-muted-foreground text-sm leading-relaxed mt-4 max-w-sm">
              {t("hero.subheadline")}
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider text-muted-foreground">Layanan</h4>
            <div className="space-y-3 text-sm text-foreground/60">
              <Link to="/booking" className="block hover:text-primary transition-colors">{t("booking.riding")}</Link>
              <Link to="/booking" className="block hover:text-primary transition-colors">{t("booking.archery")}</Link>
              <Link to="/booking" className="block hover:text-primary transition-colors">{t("booking.hba")}</Link>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider text-muted-foreground">Tentang</h4>
            <div className="space-y-3 text-sm text-foreground/60">
              <Link to="/stable" className="block hover:text-primary transition-colors">{t("nav.stable")}</Link>
              <Link to="/charity" className="block hover:text-primary transition-colors">{t("nav.charity")}</Link>
            </div>
          </div>
        </div>

        {/* Large brand name */}
        <div className="text-6xl md:text-8xl lg:text-9xl font-extrabold text-foreground/5 leading-none select-none mb-8">
          saiga stable
        </div>

        <div className="border-t border-border/30 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">© 2026 Saiga Stable. {t("footer.rights")}</p>
          <div className="flex gap-6 text-xs text-muted-foreground">
            <span className="hover:text-foreground cursor-pointer transition-colors">Privacy Policy</span>
            <span className="hover:text-foreground cursor-pointer transition-colors">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
