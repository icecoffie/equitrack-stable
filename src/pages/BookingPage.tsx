import { useLanguage } from "@/contexts/LanguageContext";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { useState, useRef } from "react";
import { CheckCircle, ArrowRight, Upload } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import iconRiding from "@/assets/icon-riding.png";
import iconArchery from "@/assets/icon-archery.png";
import iconHba from "@/assets/icon-hba.png";
import iconCalendar from "@/assets/icon-calendar.png";
import iconPeople from "@/assets/icon-people.png";
import emojiHorse from "@/assets/emoji-horse.png";

const timeSlots = ["08:00", "09:00", "10:00", "11:00", "13:00", "14:00", "15:00", "16:00"];
type BookingType = "riding" | "archery" | "hba";

const horses = [
  { name: "Sakura", breed: "Arabian", desc: "Lincah & bersahabat, cocok untuk pemula" },
  { name: "Thunder", breed: "Thoroughbred", desc: "Kuat & bertenaga, untuk pengalaman seru" },
  { name: "Bella", breed: "Paint Horse", desc: "Tenang & sabar, favorit anak-anak" },
  { name: "Storm", breed: "Warmblood", desc: "Atletis & terlatih, untuk level menengah-lanjut" },
  { name: "Coco", breed: "Pony", desc: "Kecil & jinak, sangat cocok untuk anak kecil" },
];

const BANK_INFO = "BCA 1234567890 a.n. Saiga Stable";

export default function BookingPage() {
  const { t } = useLanguage();
  const { user } = useAuth();
  const navigate = useNavigate();
  const fileRef = useRef<HTMLInputElement>(null);
  const [activeTab, setActiveTab] = useState<BookingType>("riding");
  const [step, setStep] = useState<"form" | "payment" | "done">("form");
  const [loading, setLoading] = useState(false);
  const [bookingId, setBookingId] = useState<string | null>(null);
  const [proofFile, setProofFile] = useState<File | null>(null);
  const [form, setForm] = useState({ date: "", time: "", people: 1, level: "beginner", notes: "", horse_name: "" });

  const tabs: { key: BookingType; label: string; icon: string; desc: string }[] = [
    { key: "riding", label: t("booking.riding"), icon: iconRiding, desc: "Berkuda dengan instruktur profesional" },
    { key: "archery", label: t("booking.archery"), icon: iconArchery, desc: "Latih ketepatan panahan Anda" },
    { key: "hba", label: t("booking.hba"), icon: iconHba, desc: "Kombinasi berkuda & memanah" },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) { navigate("/auth"); return; }
    setLoading(true);
    const { data, error } = await supabase.from("bookings").insert({
      user_id: user.id, type: activeTab, booking_date: form.date, booking_time: form.time,
      people: form.people, level: form.level, notes: form.notes || null,
      horse_name: form.horse_name || null,
    }).select("id").single();
    setLoading(false);
    if (error) { toast.error(error.message); return; }
    setBookingId(data.id);
    setStep("payment");
    toast.success("Booking berhasil dibuat! Silakan upload bukti pembayaran.");
  };

  const handleUploadProof = async () => {
    if (!user || !bookingId || !proofFile) return;
    setLoading(true);
    const ext = proofFile.name.split(".").pop();
    const path = `${user.id}/${bookingId}.${ext}`;
    const { error: upErr } = await supabase.storage.from("booking-proofs").upload(path, proofFile);
    if (upErr) { toast.error("Gagal upload: " + upErr.message); setLoading(false); return; }
    const { data: urlData } = supabase.storage.from("booking-proofs").getPublicUrl(path);
    
    const { error } = await supabase.from("bookings").update({
      payment_proof_url: urlData.publicUrl,
      payment_status: "proof_uploaded",
    }).eq("id", bookingId);
    
    setLoading(false);
    if (error) { toast.error(error.message); return; }
    setStep("done");
    toast.success("Bukti pembayaran berhasil diupload! 🎉");
  };

  const inputClass = "w-full h-12 px-4 rounded-xl bg-muted/50 border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 focus:bg-card outline-none transition-all text-sm";

  return (
    <div className="min-h-screen pt-24 pb-16 px-6 md:px-8">
      <div className="max-w-5xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-10">
          <span className="inline-block text-primary font-semibold text-sm uppercase tracking-wider mb-2">{t("booking.title")}</span>
          <h1 className="text-3xl md:text-4xl font-extrabold mb-2">{t("section.booking.desc")}</h1>
          <p className="text-muted-foreground max-w-lg">Pilih aktivitas favorit Anda dan booking jadwal sekarang juga.</p>
        </motion.div>

        {/* Activity Cards */}
        <div className="grid md:grid-cols-3 gap-4 mb-10">
          {tabs.map((tab, i) => (
            <motion.button key={tab.key} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
              onClick={() => setActiveTab(tab.key)}
              className={`text-left p-5 rounded-2xl transition-all duration-300 border-2 ${
                activeTab === tab.key ? "bg-card shadow-elevated border-primary/30" : "bg-card/50 border-transparent hover:bg-card hover:shadow-card"
              }`}>
              <div className="flex items-center gap-4">
                <img src={tab.icon} alt="" className={`w-14 h-14 object-contain transition-transform duration-300 ${activeTab === tab.key ? "scale-110" : ""}`} />
                <div>
                  <h3 className="font-bold">{tab.label}</h3>
                  <p className="text-xs text-muted-foreground">{tab.desc}</p>
                </div>
              </div>
            </motion.button>
          ))}
        </div>

        {/* Step: Done */}
        {step === "done" && (
          <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
            className="bg-card rounded-[1.5rem] shadow-elevated p-12 md:p-16 text-center">
            <CheckCircle className="h-20 w-20 text-primary mx-auto mb-6" />
            <h2 className="text-3xl font-extrabold mb-3">Booking & Pembayaran Berhasil!</h2>
            <p className="text-muted-foreground mb-8 max-w-sm mx-auto">Admin akan memverifikasi pembayaran Anda. Cek status di dashboard.</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button variant="hero" size="lg" onClick={() => { setStep("form"); setBookingId(null); setProofFile(null); setForm({ date: "", time: "", people: 1, level: "beginner", notes: "", horse_name: "" }); }}>
                Booking Lagi <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button variant="outline" size="lg" onClick={() => navigate("/dashboard")}>
                Lihat Dashboard
              </Button>
            </div>
          </motion.div>
        )}

        {/* Step: Payment */}
        {step === "payment" && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="bg-card rounded-[1.5rem] shadow-card p-8 md:p-10 max-w-lg mx-auto">
            <h2 className="text-2xl font-extrabold mb-2">Upload Bukti Pembayaran</h2>
            <p className="text-muted-foreground text-sm mb-6">Transfer ke rekening berikut lalu upload bukti pembayaran.</p>
            
            <div className="bg-primary/5 border border-primary/20 rounded-2xl p-5 mb-6">
              <p className="text-sm font-semibold mb-1">Transfer ke:</p>
              <p className="text-lg font-mono font-bold text-primary">{BANK_INFO}</p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-sm font-semibold mb-2 block">Bukti Transfer</label>
                <input ref={fileRef} type="file" accept="image/*" className="hidden"
                  onChange={(e) => setProofFile(e.target.files?.[0] || null)} />
                <button onClick={() => fileRef.current?.click()}
                  className="w-full h-32 rounded-2xl bg-muted/30 border-2 border-dashed border-border hover:border-primary flex flex-col items-center justify-center gap-2 text-sm text-muted-foreground transition-colors">
                  <Upload className="h-6 w-6" />
                  {proofFile ? proofFile.name : "Klik untuk upload bukti transfer"}
                </button>
              </div>
              
              <Button variant="hero" size="xl" className="w-full" onClick={handleUploadProof} disabled={!proofFile || loading}>
                {loading ? "Mengupload..." : "Kirim Bukti Pembayaran"}
              </Button>
              <Button variant="ghost" size="lg" className="w-full" onClick={() => { setStep("done"); toast.info("Anda bisa upload bukti nanti via dashboard."); }}>
                Upload Nanti
              </Button>
            </div>
          </motion.div>
        )}

        {/* Step: Form */}
        {step === "form" && (
          <motion.form initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
            onSubmit={handleSubmit} className="bg-card rounded-[1.5rem] shadow-card p-8 md:p-10">
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div className="space-y-2">
                <label className="text-sm font-semibold flex items-center gap-2">
                  <img src={iconCalendar} alt="" className="w-5 h-5" /> {t("booking.date")}
                </label>
                <input type="date" required value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className={inputClass} />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold flex items-center gap-2">
                  <img src={emojiHorse} alt="" className="w-5 h-5" /> {t("booking.time")}
                </label>
                <select required value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })} className={inputClass}>
                  <option value="">Pilih waktu</option>
                  {timeSlots.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div className="space-y-2">
                <label className="text-sm font-semibold flex items-center gap-2">
                  <img src={iconPeople} alt="" className="w-5 h-5" /> {t("booking.people")}
                </label>
                <input type="number" min={1} max={10} required value={form.people}
                  onChange={(e) => setForm({ ...form, people: parseInt(e.target.value) })} className={inputClass} />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold">{t("booking.level")}</label>
                <select value={form.level} onChange={(e) => setForm({ ...form, level: e.target.value })} className={inputClass}>
                  <option value="beginner">{t("booking.level.beginner")}</option>
                  <option value="intermediate">{t("booking.level.intermediate")}</option>
                  <option value="advanced">{t("booking.level.advanced")}</option>
                </select>
              </div>
            </div>

            {/* Horse Selection */}
            <div className="mb-6">
              <label className="text-sm font-semibold mb-3 flex items-center gap-2">
                <img src={emojiHorse} alt="" className="w-5 h-5" /> Pilih Kuda
              </label>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                {horses.map((horse) => (
                  <button key={horse.name} type="button" onClick={() => setForm({ ...form, horse_name: horse.name })}
                    className={`p-4 rounded-xl text-center transition-all border-2 ${
                      form.horse_name === horse.name
                        ? "border-primary bg-primary/10 shadow-card"
                        : "border-border/50 bg-muted/30 hover:bg-muted/60 hover:border-border"
                    }`}>
                    <img src={emojiHorse} alt={horse.name} className="w-10 h-10 mx-auto mb-1" loading="lazy" />
                    <p className="font-bold text-sm">{horse.name}</p>
                    <p className="text-[10px] text-muted-foreground">{horse.breed}</p>
                  </button>
                ))}
              </div>
              {form.horse_name && (
                <p className="text-xs text-muted-foreground mt-2">
                  {horses.find(h => h.name === form.horse_name)?.desc}
                </p>
              )}
            </div>

            <div className="space-y-2 mb-8">
              <label className="text-sm font-semibold">{t("booking.notes")}</label>
              <textarea rows={3} value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-muted/50 border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 focus:bg-card outline-none transition-all text-sm resize-none"
                placeholder="Tambahkan catatan khusus..." />
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <Button variant="hero" size="xl" type="submit" className="w-full sm:w-auto min-w-[200px]" disabled={loading}>
                {loading ? "Memproses..." : t("booking.submit")}
              </Button>
              {!user && <p className="text-sm text-muted-foreground">Anda harus <a href="/auth" className="text-primary font-semibold underline">login</a> terlebih dahulu.</p>}
            </div>
          </motion.form>
        )}
      </div>
    </div>
  );
}
