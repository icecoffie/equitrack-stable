import { useAuth } from "@/contexts/AuthContext";
import { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { motion } from "framer-motion";
import { User, CalendarCheck, Heart, Save, Upload, Image } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export default function UserDashboard() {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const fileRef = useRef<HTMLInputElement>(null);
  const [activeTab, setActiveTab] = useState<"profile" | "bookings" | "donations">("profile");
  const [profile, setProfile] = useState({ full_name: "", phone: "", avatar_url: "" });
  const [saving, setSaving] = useState(false);
  const [bookings, setBookings] = useState<any[]>([]);
  const [donations, setDonations] = useState<any[]>([]);
  const [uploadingProof, setUploadingProof] = useState<string | null>(null);

  useEffect(() => { if (!loading && !user) navigate("/auth"); }, [user, loading]);
  useEffect(() => {
    if (!user) return;
    fetchAll();
    const ch1 = supabase.channel("user-bookings-" + user.id)
      .on("postgres_changes", { event: "*", schema: "public", table: "bookings", filter: `user_id=eq.${user.id}` }, () => {
        fetchAll();
        toast.info("Status booking diperbarui!");
      }).subscribe();
    const ch2 = supabase.channel("user-donations-" + user.id)
      .on("postgres_changes", { event: "*", schema: "public", table: "donations", filter: `user_id=eq.${user.id}` }, () => {
        fetchAll();
        toast.info("Status donasi diperbarui!");
      }).subscribe();
    return () => { supabase.removeChannel(ch1); supabase.removeChannel(ch2); };
  }, [user]);

  const fetchAll = async () => {
    if (!user) return;
    const [p, b, d] = await Promise.all([
      supabase.from("profiles").select("*").eq("user_id", user.id).single(),
      supabase.from("bookings").select("*").eq("user_id", user.id).order("created_at", { ascending: false }),
      supabase.from("donations").select("*").eq("user_id", user.id).order("created_at", { ascending: false }),
    ]);
    if (p.data) setProfile({ full_name: p.data.full_name || "", phone: p.data.phone || "", avatar_url: p.data.avatar_url || "" });
    setBookings(b.data || []);
    setDonations(d.data || []);
  };

  const saveProfile = async () => {
    if (!user) return;
    setSaving(true);
    const { error } = await supabase.from("profiles").update({
      full_name: profile.full_name, phone: profile.phone, avatar_url: profile.avatar_url,
    }).eq("user_id", user.id);
    setSaving(false);
    if (error) toast.error(error.message);
    else toast.success("Profil berhasil disimpan!");
  };

  const handleUploadProof = async (bookingId: string, file: File) => {
    if (!user) return;
    setUploadingProof(bookingId);
    const ext = file.name.split(".").pop();
    const path = `${user.id}/${bookingId}.${ext}`;
    const { error: upErr } = await supabase.storage.from("booking-proofs").upload(path, file, { upsert: true });
    if (upErr) { toast.error("Gagal upload: " + upErr.message); setUploadingProof(null); return; }
    const { data: urlData } = supabase.storage.from("booking-proofs").getPublicUrl(path);
    await supabase.from("bookings").update({
      payment_proof_url: urlData.publicUrl,
      payment_status: "proof_uploaded",
    }).eq("id", bookingId);
    setUploadingProof(null);
    toast.success("Bukti pembayaran berhasil diupload!");
    fetchAll();
  };

  const fmt = (n: number) => new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", minimumFractionDigits: 0 }).format(n);
  const fmtDate = (d: string) => new Date(d).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" });

  const statusBadge = (s: string) => {
    const colors: Record<string, string> = {
      pending: "bg-accent/20 text-accent-foreground",
      approved: "bg-primary/20 text-primary",
      completed: "bg-primary/20 text-primary",
      rejected: "bg-destructive/20 text-destructive",
      unpaid: "bg-muted text-muted-foreground",
      proof_uploaded: "bg-accent/20 text-accent-foreground",
      verified: "bg-primary/20 text-primary",
    };
    const labels: Record<string, string> = {
      unpaid: "Belum Bayar", proof_uploaded: "Menunggu Verifikasi", verified: "Terverifikasi", rejected: "Ditolak",
      pending: "Pending", approved: "Dikonfirmasi", completed: "Selesai",
    };
    return <span className={`px-2 py-1 rounded-lg text-xs font-semibold ${colors[s] || "bg-muted text-muted-foreground"}`}>{labels[s] || s}</span>;
  };

  const tabs = [
    { key: "profile" as const, label: "Profil", icon: User },
    { key: "bookings" as const, label: "Booking", icon: CalendarCheck },
    { key: "donations" as const, label: "Donasi", icon: Heart },
  ];

  const inputClass = "w-full h-12 px-4 rounded-xl bg-muted/50 border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-sm";

  if (loading) return <div className="min-h-screen flex items-center justify-center"><div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full" /></div>;

  return (
    <div className="min-h-screen pt-24 pb-16 px-4 md:px-8">
      <div className="max-w-5xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="mb-8">
            <h1 className="text-3xl font-extrabold">Dashboard</h1>
            <p className="text-muted-foreground">Selamat datang, {profile.full_name || user?.email?.split("@")[0]}</p>
          </div>

          <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
            {tabs.map((tab) => (
              <button key={tab.key} onClick={() => setActiveTab(tab.key)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all whitespace-nowrap ${
                  activeTab === tab.key ? "gradient-primary text-primary-foreground shadow-card" : "bg-card text-muted-foreground hover:text-foreground"
                }`}>
                <tab.icon className="h-4 w-4" /> {tab.label}
              </button>
            ))}
          </div>

          <div className="bg-card rounded-2xl shadow-card p-6 md:p-8">
            {activeTab === "profile" && (
              <div className="max-w-lg space-y-6">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-20 h-20 rounded-2xl bg-primary/10 flex items-center justify-center text-3xl font-bold text-primary">
                    {profile.full_name?.[0]?.toUpperCase() || "?"}
                  </div>
                  <div>
                    <h2 className="text-xl font-bold">{profile.full_name || "Belum diatur"}</h2>
                    <p className="text-sm text-muted-foreground">{user?.email}</p>
                  </div>
                </div>
                <div>
                  <label className="text-sm font-semibold mb-1 block">Nama Lengkap</label>
                  <input value={profile.full_name} onChange={(e) => setProfile({ ...profile, full_name: e.target.value })} className={inputClass} />
                </div>
                <div>
                  <label className="text-sm font-semibold mb-1 block">No. Telepon</label>
                  <input value={profile.phone} onChange={(e) => setProfile({ ...profile, phone: e.target.value })} className={inputClass} placeholder="+62..." />
                </div>
                <Button variant="hero" size="lg" onClick={saveProfile} disabled={saving}>
                  <Save className="h-4 w-4 mr-2" /> {saving ? "Menyimpan..." : "Simpan Profil"}
                </Button>
              </div>
            )}

            {activeTab === "bookings" && (
              <div className="space-y-3">
                <h2 className="text-lg font-bold mb-4">Riwayat Booking</h2>
                {bookings.length === 0 ? <p className="text-muted-foreground text-sm">Belum ada booking.</p> : (
                  <div className="space-y-3">
                    {bookings.map((b) => (
                      <div key={b.id} className="p-4 rounded-xl bg-muted/30 hover:bg-muted/50 transition-colors">
                        <div className="flex items-center justify-between mb-2">
                          <div>
                            <p className="font-semibold capitalize">{b.type} {b.horse_name ? `- ${b.horse_name}` : ""}</p>
                            <p className="text-xs text-muted-foreground">{fmtDate(b.booking_date)} - {b.booking_time} - {b.people} orang - {b.level}</p>
                          </div>
                          <div className="flex flex-col items-end gap-1">
                            {statusBadge(b.status)}
                            {statusBadge(b.payment_status || "unpaid")}
                          </div>
                        </div>
                        {/* Upload proof if unpaid */}
                        {(!b.payment_status || b.payment_status === "unpaid" || b.payment_status === "rejected") && (
                          <div className="mt-3 pt-3 border-t border-border/50">
                            <input type="file" accept="image/*" className="hidden" id={`proof-${b.id}`}
                              onChange={(e) => { const f = e.target.files?.[0]; if (f) handleUploadProof(b.id, f); }} />
                            <label htmlFor={`proof-${b.id}`}
                              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-primary/10 text-primary text-sm font-semibold cursor-pointer hover:bg-primary/20 transition-colors">
                              <Upload className="h-4 w-4" />
                              {uploadingProof === b.id ? "Mengupload..." : b.payment_status === "rejected" ? "Upload Ulang Bukti" : "Upload Bukti Bayar"}
                            </label>
                          </div>
                        )}
                        {b.payment_proof_url && (
                          <div className="mt-2 flex items-center gap-2">
                            <Image className="h-4 w-4 text-muted-foreground" />
                            <a href={b.payment_proof_url} target="_blank" rel="noopener noreferrer" className="text-xs text-primary underline">Lihat bukti</a>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === "donations" && (
              <div className="space-y-3">
                <h2 className="text-lg font-bold mb-4">Riwayat Donasi</h2>
                {donations.length === 0 ? <p className="text-muted-foreground text-sm">Belum ada donasi.</p> : (
                  <div className="space-y-3">
                    {donations.map((d) => (
                      <div key={d.id} className="flex items-center justify-between p-4 rounded-xl bg-muted/30 hover:bg-muted/50 transition-colors">
                        <div>
                          <p className="font-semibold">{fmt(d.amount)}</p>
                          <p className="text-xs text-muted-foreground">{fmtDate(d.created_at)} - {d.message || "-"}</p>
                        </div>
                        {statusBadge(d.status || "pending")}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
