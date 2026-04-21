import { useLanguage } from "@/contexts/LanguageContext";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import { Heart, TrendingUp, ArrowRight, Upload, MessageCircle, CheckCircle } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import iconCharity from "@/assets/icon-charity.png";

const donationAmounts = [25000, 50000, 100000, 250000, 500000];
const WA_NUMBER = "6281234567890";
const BANK_INFO = "BCA 1234567890 a.n. Saiga Stable";

export default function CharityPage() {
  const { t } = useLanguage();
  const { user } = useAuth();
  const navigate = useNavigate();
  const fileRef = useRef<HTMLInputElement>(null);
  const [selected, setSelected] = useState(50000);
  const [donated, setDonated] = useState(false);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [totalRaised, setTotalRaised] = useState(0);
  const [donorName, setDonorName] = useState("");
  const [message, setMessage] = useState("");
  const [proofFile, setProofFile] = useState<File | null>(null);
  const goal = 10000000;

  useEffect(() => { fetchTotal(); }, []);

  const fetchTotal = async () => {
    const { data } = await supabase.from("donations").select("amount");
    if (data) setTotalRaised(data.reduce((s, d) => s + d.amount, 0));
  };

  const handleDonate = async () => {
    if (!user) { navigate("/auth"); return; }
    setLoading(true);

    let proofUrl: string | null = null;
    if (proofFile) {
      setUploading(true);
      const ext = proofFile.name.split(".").pop();
      const path = `${user.id}/${Date.now()}.${ext}`;
      const { error: upErr } = await supabase.storage.from("donation-proofs").upload(path, proofFile);
      if (upErr) { toast.error("Gagal upload bukti: " + upErr.message); setLoading(false); setUploading(false); return; }
      const { data: urlData } = supabase.storage.from("donation-proofs").getPublicUrl(path);
      proofUrl = urlData.publicUrl;
      setUploading(false);
    }

    const { error } = await supabase.from("donations").insert({
      user_id: user.id,
      amount: selected,
      donor_name: donorName || user.email?.split("@")[0] || "Anonim",
      message: message || null,
      proof_url: proofUrl,
      status: proofUrl ? "proof_uploaded" : "pending",
    });
    setLoading(false);
    if (error) { toast.error(error.message); return; }
    setDonated(true);
    toast.success("Terima kasih atas donasi Anda! 🎉");
    fetchTotal();
    setTimeout(() => setDonated(false), 5000);
  };

  const handleWAConfirm = () => {
    const msg = encodeURIComponent(
      `🐴 *Konfirmasi Donasi Saiga Stable*\n\nNama: ${donorName || "Anonim"}\nJumlah: ${fmt(selected)}\nPesan: ${message || "-"}\n\nSaya sudah transfer ke ${BANK_INFO}.\nMohon dikonfirmasi. Terima kasih! 🙏`
    );
    window.open(`https://wa.me/${WA_NUMBER}?text=${msg}`, "_blank");
  };

  const progress = Math.min((totalRaised / goal) * 100, 100);
  const fmt = (n: number) => new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", minimumFractionDigits: 0 }).format(n);

  return (
    <div className="min-h-screen pt-24 pb-16 px-6 md:px-8">
      <div className="max-w-4xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          {/* Header */}
          <div className="flex flex-col md:flex-row items-center gap-8 mb-14">
            <motion.img src={iconCharity} alt="" className="w-32 h-32 drop-shadow-xl"
              initial={{ scale: 0.8, rotate: -10 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: "spring", bounce: 0.4 }} />
            <div className="text-center md:text-left">
              <span className="inline-block text-primary font-semibold text-sm uppercase tracking-wider mb-2">Charity</span>
              <h1 className="text-3xl md:text-4xl font-extrabold mb-3">{t("section.charity.title")}</h1>
              <p className="text-muted-foreground max-w-md">{t("section.charity.desc")}</p>
            </div>
          </div>

          {/* Progress Card */}
          <div className="bg-card rounded-[1.5rem] shadow-card p-8 mb-8">
            <div className="flex justify-between text-sm font-semibold mb-4">
              <span className="text-primary">{t("charity.raised")}: {fmt(totalRaised)}</span>
              <span className="text-muted-foreground">{t("charity.goal")}: {fmt(goal)}</span>
            </div>
            <div className="h-5 bg-muted rounded-full overflow-hidden mb-3">
              <motion.div initial={{ width: 0 }} animate={{ width: `${progress}%` }} transition={{ duration: 1.5, ease: "easeOut" }}
                className="h-full gradient-primary rounded-full relative">
                <span className="absolute right-2 top-1/2 -translate-y-1/2 text-xs font-bold text-primary-foreground">{Math.round(progress)}%</span>
              </motion.div>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <TrendingUp className="h-4 w-4 text-primary" />
              <span>Bantu kami mencapai target!</span>
            </div>
          </div>

          {/* Bank Info */}
          <div className="bg-primary/5 border border-primary/20 rounded-2xl p-6 mb-8">
            <h3 className="font-bold mb-2">Transfer ke Rekening:</h3>
            <p className="text-lg font-mono font-bold text-primary">{BANK_INFO}</p>
            <p className="text-sm text-muted-foreground mt-2">Setelah transfer, upload bukti atau konfirmasi via WhatsApp</p>
          </div>

          {/* Donation Card */}
          <div className="bg-card rounded-[1.5rem] shadow-card p-8 md:p-10">
            {donated ? (
              <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-center py-10">
                <CheckCircle className="h-20 w-20 text-primary mx-auto mb-6" />
                <h2 className="text-3xl font-extrabold mb-3">Terima Kasih! 🥕</h2>
                <p className="text-muted-foreground">Donasi Anda sangat berarti bagi kuda-kuda kami.</p>
              </motion.div>
            ) : (
              <>
                <h3 className="font-bold text-xl mb-6">{t("charity.donate")}</h3>
                
                {/* Amount Selection */}
                <div className="grid grid-cols-3 sm:grid-cols-5 gap-3 mb-6">
                  {donationAmounts.map((amt) => (
                    <button key={amt} onClick={() => setSelected(amt)}
                      className={`py-4 px-3 rounded-2xl text-sm font-bold transition-all duration-200 ${
                        selected === amt ? "gradient-primary text-primary-foreground shadow-elevated scale-105" : "bg-muted text-secondary-foreground hover:bg-muted/80 hover:scale-[1.02]"
                      }`}>{fmt(amt)}</button>
                  ))}
                </div>

                {/* Form Fields */}
                <div className="space-y-4 mb-6">
                  <div>
                    <label className="text-sm font-semibold mb-1 block">Nama Donatur</label>
                    <input value={donorName} onChange={(e) => setDonorName(e.target.value)}
                      className="w-full h-12 px-4 rounded-xl bg-muted/50 border border-border focus:border-primary outline-none transition-all text-sm"
                      placeholder="Nama Anda (opsional)" />
                  </div>
                  <div>
                    <label className="text-sm font-semibold mb-1 block">Pesan</label>
                    <textarea value={message} onChange={(e) => setMessage(e.target.value)} rows={2}
                      className="w-full px-4 py-3 rounded-xl bg-muted/50 border border-border focus:border-primary outline-none transition-all text-sm resize-none"
                      placeholder="Pesan atau doa untuk kuda-kuda kami..." />
                  </div>
                  <div>
                    <label className="text-sm font-semibold mb-1 block">Upload Bukti Transfer</label>
                    <input ref={fileRef} type="file" accept="image/*" className="hidden"
                      onChange={(e) => setProofFile(e.target.files?.[0] || null)} />
                    <button onClick={() => fileRef.current?.click()}
                      className="w-full h-12 px-4 rounded-xl bg-muted/50 border border-dashed border-border hover:border-primary flex items-center gap-3 text-sm text-muted-foreground transition-colors">
                      <Upload className="h-4 w-4" />
                      {proofFile ? proofFile.name : "Pilih file bukti transfer..."}
                    </button>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-col sm:flex-row gap-3">
                  <Button variant="hero" size="xl" className="flex-1" onClick={handleDonate} disabled={loading || uploading}>
                    {loading ? (uploading ? "Mengupload..." : "Memproses...") : `Donasi ${fmt(selected)}`}
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                  <Button variant="outline" size="xl" className="flex-1 gap-2" onClick={handleWAConfirm}>
                    <MessageCircle className="h-5 w-5" /> Konfirmasi via WA
                  </Button>
                </div>

                {!user && <p className="text-center text-sm text-muted-foreground mt-4">
                  <a href="/auth" className="text-primary font-semibold underline">Login</a> terlebih dahulu untuk berdonasi.
                </p>}
              </>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
