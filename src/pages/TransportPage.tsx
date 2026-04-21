import { useLanguage } from "@/contexts/LanguageContext";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { useState } from "react";
import { CheckCircle, ArrowRight } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import iconTransport from "@/assets/icon-transport.png";
import iconCalendar from "@/assets/icon-calendar.png";

export default function TransportPage() {
  const { t } = useLanguage();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ pickup: "", destination: "", horseType: "", date: "", notes: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) { navigate("/auth"); return; }
    setLoading(true);
    const { error } = await supabase.from("transport_requests").insert({
      user_id: user.id, pickup_location: form.pickup, destination: form.destination,
      horse_type: form.horseType, transport_date: form.date, notes: form.notes || null,
    });
    setLoading(false);
    if (error) { toast.error(error.message); return; }
    setSubmitted(true);
    toast.success("Permintaan transport terkirim!");
  };

  const inputClass = "w-full h-12 px-4 rounded-xl bg-muted/50 border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 focus:bg-card outline-none transition-all text-sm";

  return (
    <div className="min-h-screen pt-24 pb-16 px-6 md:px-8">
      <div className="max-w-4xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          {/* Header */}
          <div className="flex flex-col md:flex-row items-center gap-8 mb-14">
            <motion.img
              src={iconTransport}
              alt=""
              className="w-32 h-32 drop-shadow-xl"
              initial={{ x: -30, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ type: "spring", bounce: 0.3 }}
            />
            <div className="text-center md:text-left">
              <span className="inline-block text-primary font-semibold text-sm uppercase tracking-wider mb-2">Transport</span>
              <h1 className="text-3xl md:text-4xl font-extrabold mb-3">{t("section.transport.title")}</h1>
              <p className="text-muted-foreground max-w-md">{t("section.transport.desc")}</p>
            </div>
          </div>

          {submitted ? (
            <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
              className="bg-card rounded-[1.5rem] shadow-elevated p-12 md:p-16 text-center">
              <CheckCircle className="h-20 w-20 text-primary mx-auto mb-6" />
              <h2 className="text-3xl font-extrabold mb-3">Permintaan Terkirim! 🚛</h2>
              <p className="text-muted-foreground mb-8">Tim kami akan menghubungi Anda segera.</p>
              <Button variant="hero" size="lg" onClick={() => { setSubmitted(false); setForm({ pickup: "", destination: "", horseType: "", date: "", notes: "" }); }}>
                Ajukan Lagi <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </motion.div>
          ) : (
            <motion.form
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              onSubmit={handleSubmit}
              className="bg-card rounded-[1.5rem] shadow-card p-8 md:p-10"
            >
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold">📍 {t("transport.pickup")}</label>
                  <input required value={form.pickup} onChange={(e) => setForm({ ...form, pickup: e.target.value })}
                    className={inputClass} placeholder="Masukkan lokasi penjemputan" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold">📍 {t("transport.destination")}</label>
                  <input required value={form.destination} onChange={(e) => setForm({ ...form, destination: e.target.value })}
                    className={inputClass} placeholder="Masukkan tujuan" />
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold">🐴 {t("transport.horseType")}</label>
                  <input required value={form.horseType} onChange={(e) => setForm({ ...form, horseType: e.target.value })}
                    className={inputClass} placeholder="Contoh: Arabian, Thoroughbred" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold flex items-center gap-2">
                    <img src={iconCalendar} alt="" className="w-5 h-5" /> {t("transport.date")}
                  </label>
                  <input type="date" required value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className={inputClass} />
                </div>
              </div>
              <div className="space-y-2 mb-8">
                <label className="text-sm font-semibold">📝 {t("booking.notes")}</label>
                <textarea rows={3} value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-muted/50 border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 focus:bg-card outline-none transition-all text-sm resize-none"
                  placeholder="Instruksi khusus..." />
              </div>
              <div className="flex flex-col sm:flex-row items-center gap-4">
                <Button variant="hero" size="xl" type="submit" className="w-full sm:w-auto min-w-[200px]" disabled={loading}>
                  {loading ? "Memproses..." : t("transport.submit")}
                </Button>
                {!user && <p className="text-sm text-muted-foreground">
                  <a href="/auth" className="text-primary font-semibold underline">Login</a> terlebih dahulu.
                </p>}
              </div>
            </motion.form>
          )}
        </motion.div>
      </div>
    </div>
  );
}
