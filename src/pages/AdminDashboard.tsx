import { useAuth } from "@/contexts/AuthContext";
import { useEffect, useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { motion, AnimatePresence } from "framer-motion";
import {
  CalendarCheck, Heart, CheckCircle, XCircle, DollarSign, Image as ImageIcon, AlertCircle,
  BarChart3, TrendingUp, Clock, Eye, X, ThumbsUp, ThumbsDown
} from "lucide-react";
import { toast } from "sonner";
import {
  ChartContainer, ChartTooltip, ChartTooltipContent
} from "@/components/ui/chart";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, PieChart, Pie, Cell, LineChart, Line, AreaChart, Area
} from "recharts";
import { Button } from "@/components/ui/button";

interface Booking {
  id: string; booking_date: string; booking_time: string; type: string; level: string;
  people: number; status: string; horse_name: string | null; notes: string | null;
  created_at: string; payment_proof_url: string | null; payment_status: string;
}

const COLORS = [
  "#22c55e", "#3b82f6", "#f59e0b", "#ef4444", "#8b5cf6", "#06b6d4", "#ec4899", "#14b8a6"
];

export default function AdminDashboard() {
  const { user, isAdmin, loading } = useAuth();
  const navigate = useNavigate();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [donations, setDonations] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState<"overview" | "bookings" | "donations">("overview");
  const [proofModal, setProofModal] = useState<string | null>(null);

  useEffect(() => { if (!loading && (!user || !isAdmin)) navigate("/"); }, [user, isAdmin, loading]);

  useEffect(() => {
    if (isAdmin) {
      fetchAll();
      const ch1 = supabase
        .channel("admin-bookings")
        .on("postgres_changes", { event: "*", schema: "public", table: "bookings" }, () => {
          fetchAll();
          toast.info("Data booking diperbarui!");
        })
        .subscribe();
      const ch2 = supabase
        .channel("admin-donations")
        .on("postgres_changes", { event: "*", schema: "public", table: "donations" }, () => {
          fetchAll();
          toast.info("Data donasi diperbarui!");
        })
        .subscribe();
      return () => { supabase.removeChannel(ch1); supabase.removeChannel(ch2); };
    }
  }, [isAdmin]);

  const fetchAll = async () => {
    const [b, d] = await Promise.all([
      supabase.from("bookings").select("*").order("created_at", { ascending: false }),
      supabase.from("donations").select("*").order("created_at", { ascending: false }),
    ]);
    setBookings((b.data || []) as Booking[]);
    setDonations(d.data || []);
  };

  const updateBookingStatus = async (id: string, status: string) => {
    const { error } = await supabase.from("bookings").update({ status }).eq("id", id);
    if (error) { toast.error(error.message); return; }
    toast.success(`Booking ${status === "approved" ? "dikonfirmasi ✅" : "ditolak ❌"}`);
  };

  const updatePaymentStatus = async (id: string, payment_status: string) => {
    const updates: any = { payment_status };
    if (payment_status === "verified") updates.status = "approved";
    if (payment_status === "rejected") updates.status = "rejected";
    const { error } = await supabase.from("bookings").update(updates).eq("id", id);
    if (error) { toast.error(error.message); return; }
    toast.success(`Pembayaran ${payment_status === "verified" ? "diverifikasi ✅" : "ditolak ❌"}`);
  };

  const updateDonationStatus = async (id: string, status: string) => {
    const { error } = await supabase.from("donations").update({ status }).eq("id", id);
    if (error) { toast.error(error.message); return; }
    toast.success(`Donasi ${status === "verified" ? "dikonfirmasi ✅" : "ditolak ❌"}`);
  };

  const fmtDate = (d: string) => new Date(d).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" });
  const fmt = (n: number) => new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", minimumFractionDigits: 0 }).format(n);

  // Stats
  const totalBookings = bookings.length;
  const pendingPayments = bookings.filter(b => b.payment_status === "proof_uploaded").length;
  const confirmedBookings = bookings.filter(b => b.status === "approved").length;
  const totalDonations = donations.reduce((s, d) => s + (d.amount || 0), 0);
  const pendingDonations = donations.filter(d => d.status === "pending" || d.status === "proof_uploaded").length;

  // Chart data
  const bookingsByType = useMemo(() => {
    const counts: Record<string, number> = {};
    bookings.forEach(b => { counts[b.type] = (counts[b.type] || 0) + 1; });
    return Object.entries(counts).map(([name, value]) => ({ name: name.charAt(0).toUpperCase() + name.slice(1), value }));
  }, [bookings]);

  const horseUsage = useMemo(() => {
    const counts: Record<string, number> = {};
    bookings.forEach(b => { if (b.horse_name) counts[b.horse_name] = (counts[b.horse_name] || 0) + 1; });
    return Object.entries(counts).map(([name, value]) => ({ name, value }));
  }, [bookings]);

  const bookingsByDate = useMemo(() => {
    const counts: Record<string, number> = {};
    bookings.forEach(b => {
      const d = new Date(b.booking_date).toLocaleDateString("id-ID", { day: "2-digit", month: "short" });
      counts[d] = (counts[d] || 0) + 1;
    });
    return Object.entries(counts).slice(-14).map(([date, count]) => ({ date, count }));
  }, [bookings]);

  const timeSlotUsage = useMemo(() => {
    const counts: Record<string, number> = {};
    bookings.forEach(b => { counts[b.booking_time] = (counts[b.booking_time] || 0) + 1; });
    return Object.entries(counts).sort((a, b) => a[0].localeCompare(b[0])).map(([time, count]) => ({ time, count }));
  }, [bookings]);

  const paymentStatusData = useMemo(() => {
    const counts: Record<string, number> = { unpaid: 0, proof_uploaded: 0, verified: 0, rejected: 0 };
    bookings.forEach(b => { if (counts[b.payment_status] !== undefined) counts[b.payment_status]++; });
    const labels: Record<string, string> = { unpaid: "Belum Bayar", proof_uploaded: "Bukti Diupload", verified: "Terverifikasi", rejected: "Ditolak" };
    return Object.entries(counts).filter(([, v]) => v > 0).map(([key, value]) => ({ name: labels[key], value }));
  }, [bookings]);

  const statusBadge = (s: string) => {
    const map: Record<string, { bg: string; text: string; label: string }> = {
      pending: { bg: "bg-amber-500/15", text: "text-amber-500", label: "Pending" },
      approved: { bg: "bg-emerald-500/15", text: "text-emerald-500", label: "Dikonfirmasi" },
      completed: { bg: "bg-blue-500/15", text: "text-blue-500", label: "Selesai" },
      rejected: { bg: "bg-red-500/15", text: "text-red-500", label: "Ditolak" },
      unpaid: { bg: "bg-gray-500/15", text: "text-gray-400", label: "Belum Bayar" },
      proof_uploaded: { bg: "bg-amber-500/15", text: "text-amber-500", label: "Bukti Diupload" },
      verified: { bg: "bg-emerald-500/15", text: "text-emerald-500", label: "Terverifikasi" },
    };
    const info = map[s] || { bg: "bg-gray-500/15", text: "text-gray-400", label: s };
    return <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${info.bg} ${info.text}`}>{info.label}</span>;
  };

  const chartConfig = {
    count: { label: "Jumlah", color: "#22c55e" },
    value: { label: "Jumlah", color: "#3b82f6" },
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center"><div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full" /></div>;

  return (
    <div className="min-h-screen pt-24 pb-16 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="mb-8">
            <h1 className="text-3xl font-extrabold">Admin Dashboard</h1>
            <p className="text-muted-foreground">Kelola booking & donasi Saiga Stable secara realtime</p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
            {[
              { label: "Total Booking", value: totalBookings, icon: CalendarCheck, color: "text-blue-500", bg: "bg-blue-500/10" },
              { label: "Menunggu Verifikasi", value: pendingPayments, icon: AlertCircle, color: "text-amber-500", bg: "bg-amber-500/10" },
              { label: "Dikonfirmasi", value: confirmedBookings, icon: CheckCircle, color: "text-emerald-500", bg: "bg-emerald-500/10" },
              { label: "Total Donasi", value: fmt(totalDonations), icon: Heart, color: "text-pink-500", bg: "bg-pink-500/10" },
              { label: "Donasi Pending", value: pendingDonations, icon: DollarSign, color: "text-purple-500", bg: "bg-purple-500/10" },
            ].map((s, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                className="bg-card rounded-2xl shadow-card p-5 border border-border/50">
                <div className={`w-10 h-10 rounded-xl ${s.bg} flex items-center justify-center mb-3`}>
                  <s.icon className={`h-5 w-5 ${s.color}`} />
                </div>
                <p className="text-2xl font-extrabold">{s.value}</p>
                <p className="text-xs text-muted-foreground">{s.label}</p>
              </motion.div>
            ))}
          </div>

          {/* Tabs */}
          <div className="flex gap-2 mb-6 overflow-x-auto">
            {[
              { key: "overview" as const, label: "Overview", icon: BarChart3 },
              { key: "bookings" as const, label: `Booking (${pendingPayments} pending)`, icon: CalendarCheck },
              { key: "donations" as const, label: `Donasi (${pendingDonations} pending)`, icon: Heart },
            ].map((tab) => (
              <button key={tab.key} onClick={() => setActiveTab(tab.key)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all whitespace-nowrap ${
                  activeTab === tab.key ? "gradient-primary text-primary-foreground shadow-card" : "bg-card text-muted-foreground hover:text-foreground border border-border/50"
                }`}>
                <tab.icon className="h-4 w-4" /> {tab.label}
              </button>
            ))}
          </div>

          {/* Overview Tab */}
          {activeTab === "overview" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Booking Trend - Area Chart */}
              <div className="bg-card rounded-2xl shadow-card p-6 border border-border/50">
                <h3 className="text-lg font-bold mb-4 flex items-center gap-2"><TrendingUp className="h-5 w-5 text-blue-500" /> Tren Booking</h3>
                {bookingsByDate.length > 0 ? (
                  <ChartContainer config={chartConfig} className="h-[250px] w-full">
                    <AreaChart data={bookingsByDate}>
                      <defs>
                        <linearGradient id="colorBooking" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                          <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" className="stroke-border/30" />
                      <XAxis dataKey="date" className="text-xs" tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 11 }} />
                      <YAxis allowDecimals={false} tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 11 }} />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Area type="monotone" dataKey="count" stroke="#3b82f6" strokeWidth={2} fill="url(#colorBooking)" />
                    </AreaChart>
                  </ChartContainer>
                ) : <p className="text-muted-foreground text-sm text-center py-12">Belum ada data</p>}
              </div>

              {/* Booking by Type */}
              <div className="bg-card rounded-2xl shadow-card p-6 border border-border/50">
                <h3 className="text-lg font-bold mb-4 flex items-center gap-2"><BarChart3 className="h-5 w-5 text-purple-500" /> Booking per Aktivitas</h3>
                {bookingsByType.length > 0 ? (
                  <ChartContainer config={chartConfig} className="h-[250px] w-full">
                    <BarChart data={bookingsByType}>
                      <CartesianGrid strokeDasharray="3 3" className="stroke-border/30" />
                      <XAxis dataKey="name" tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 11 }} />
                      <YAxis allowDecimals={false} tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 11 }} />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                        {bookingsByType.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                      </Bar>
                    </BarChart>
                  </ChartContainer>
                ) : <p className="text-muted-foreground text-sm text-center py-12">Belum ada data</p>}
              </div>

              {/* Horse Usage Pie */}
              <div className="bg-card rounded-2xl shadow-card p-6 border border-border/50">
                <h3 className="text-lg font-bold mb-4 flex items-center gap-2">🐴 Penggunaan Kuda</h3>
                {horseUsage.length > 0 ? (
                  <ChartContainer config={chartConfig} className="h-[250px] w-full">
                    <PieChart>
                      <Pie data={horseUsage} cx="50%" cy="50%" outerRadius={90} innerRadius={40} dataKey="value" nameKey="name"
                        label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                        labelLine={{ stroke: 'hsl(var(--muted-foreground))' }}>
                        {horseUsage.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                      </Pie>
                      <ChartTooltip content={<ChartTooltipContent />} />
                    </PieChart>
                  </ChartContainer>
                ) : <p className="text-muted-foreground text-sm text-center py-12">Belum ada data</p>}
              </div>

              {/* Time Slot */}
              <div className="bg-card rounded-2xl shadow-card p-6 border border-border/50">
                <h3 className="text-lg font-bold mb-4 flex items-center gap-2"><Clock className="h-5 w-5 text-cyan-500" /> Ketersediaan Waktu</h3>
                {timeSlotUsage.length > 0 ? (
                  <ChartContainer config={chartConfig} className="h-[250px] w-full">
                    <BarChart data={timeSlotUsage} layout="vertical">
                      <CartesianGrid strokeDasharray="3 3" className="stroke-border/30" />
                      <XAxis type="number" allowDecimals={false} tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 11 }} />
                      <YAxis type="category" dataKey="time" width={60} tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 11 }} />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Bar dataKey="count" radius={[0, 8, 8, 0]}>
                        {timeSlotUsage.map((_, i) => <Cell key={i} fill={COLORS[(i + 2) % COLORS.length]} />)}
                      </Bar>
                    </BarChart>
                  </ChartContainer>
                ) : <p className="text-muted-foreground text-sm text-center py-12">Belum ada data</p>}
              </div>

              {/* Payment Status Pie */}
              <div className="bg-card rounded-2xl shadow-card p-6 border border-border/50">
                <h3 className="text-lg font-bold mb-4 flex items-center gap-2"><DollarSign className="h-5 w-5 text-amber-500" /> Status Pembayaran</h3>
                {paymentStatusData.length > 0 ? (
                  <ChartContainer config={chartConfig} className="h-[250px] w-full">
                    <PieChart>
                      <Pie data={paymentStatusData} cx="50%" cy="50%" outerRadius={90} innerRadius={40} dataKey="value" nameKey="name"
                        label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                        labelLine={{ stroke: 'hsl(var(--muted-foreground))' }}>
                        {paymentStatusData.map((_, i) => <Cell key={i} fill={COLORS[(i + 3) % COLORS.length]} />)}
                      </Pie>
                      <ChartTooltip content={<ChartTooltipContent />} />
                    </PieChart>
                  </ChartContainer>
                ) : <p className="text-muted-foreground text-sm text-center py-12">Belum ada data</p>}
              </div>

              {/* Donation Summary */}
              <div className="bg-card rounded-2xl shadow-card p-6 border border-border/50">
                <h3 className="text-lg font-bold mb-4 flex items-center gap-2"><Heart className="h-5 w-5 text-pink-500" /> Ringkasan Donasi</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-3 bg-pink-500/5 rounded-xl border border-pink-500/10">
                    <span className="text-sm text-muted-foreground">Total Donasi</span>
                    <span className="font-bold text-lg">{fmt(totalDonations)}</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-blue-500/5 rounded-xl border border-blue-500/10">
                    <span className="text-sm text-muted-foreground">Jumlah Donor</span>
                    <span className="font-bold text-lg">{donations.length}</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-purple-500/5 rounded-xl border border-purple-500/10">
                    <span className="text-sm text-muted-foreground">Rata-rata</span>
                    <span className="font-bold text-lg">{donations.length > 0 ? fmt(totalDonations / donations.length) : "Rp0"}</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-amber-500/5 rounded-xl border border-amber-500/10">
                    <span className="text-sm text-muted-foreground">Pending Review</span>
                    <span className="font-bold text-lg text-amber-500">{pendingDonations}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Bookings Tab */}
          {activeTab === "bookings" && (
            <div className="space-y-4">
              {bookings.length === 0 && (
                <div className="bg-card rounded-2xl shadow-card p-12 text-center border border-border/50">
                  <CalendarCheck className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">Belum ada booking</p>
                </div>
              )}
              {bookings.map((b) => (
                <motion.div key={b.id} initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }}
                  className="bg-card rounded-2xl shadow-card border border-border/50 p-5 hover:border-border transition-colors">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    {/* Info */}
                    <div className="flex-1 space-y-2">
                      <div className="flex items-center gap-3 flex-wrap">
                        <span className="font-bold text-base capitalize">{b.type}</span>
                        {statusBadge(b.status)}
                        {statusBadge(b.payment_status || "unpaid")}
                      </div>
                      <div className="flex flex-wrap gap-x-6 gap-y-1 text-sm text-muted-foreground">
                        <span>📅 {fmtDate(b.booking_date)} • {b.booking_time}</span>
                        <span>🐴 {b.horse_name || "Belum dipilih"}</span>
                        <span>👤 {b.people} orang • {b.level}</span>
                      </div>
                      {b.notes && <p className="text-xs text-muted-foreground italic">"{b.notes}"</p>}
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-2 flex-shrink-0 flex-wrap">
                      {/* View proof */}
                      {b.payment_proof_url && (
                        <Button variant="outline" size="sm" className="gap-1.5 border-blue-500/30 text-blue-500 hover:bg-blue-500/10"
                          onClick={() => setProofModal(b.payment_proof_url)}>
                          <Eye className="h-4 w-4" /> Lihat Bukti
                        </Button>
                      )}

                      {/* Payment actions */}
                      {b.payment_status === "proof_uploaded" && (
                        <>
                          <Button size="sm" className="gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white"
                            onClick={() => updatePaymentStatus(b.id, "verified")}>
                            <ThumbsUp className="h-4 w-4" /> Terima
                          </Button>
                          <Button size="sm" variant="destructive" className="gap-1.5"
                            onClick={() => updatePaymentStatus(b.id, "rejected")}>
                            <ThumbsDown className="h-4 w-4" /> Tolak
                          </Button>
                        </>
                      )}

                      {/* Booking status actions */}
                      {b.status === "pending" && b.payment_status !== "proof_uploaded" && (
                        <>
                          <Button size="sm" className="gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white"
                            onClick={() => updateBookingStatus(b.id, "approved")}>
                            <CheckCircle className="h-4 w-4" /> Konfirmasi
                          </Button>
                          <Button size="sm" variant="destructive" className="gap-1.5"
                            onClick={() => updateBookingStatus(b.id, "rejected")}>
                            <XCircle className="h-4 w-4" /> Tolak
                          </Button>
                        </>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          {/* Donations Tab */}
          {activeTab === "donations" && (
            <div className="space-y-4">
              {donations.length === 0 && (
                <div className="bg-card rounded-2xl shadow-card p-12 text-center border border-border/50">
                  <Heart className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">Belum ada donasi</p>
                </div>
              )}
              {donations.map((d) => (
                <motion.div key={d.id} initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }}
                  className="bg-card rounded-2xl shadow-card border border-border/50 p-5 hover:border-border transition-colors">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    {/* Info */}
                    <div className="flex-1 space-y-2">
                      <div className="flex items-center gap-3 flex-wrap">
                        <span className="font-bold text-base">{d.donor_name || "Anonim"}</span>
                        <span className="font-extrabold text-lg text-primary">{fmt(d.amount)}</span>
                        {statusBadge(d.status || "pending")}
                      </div>
                      <div className="flex flex-wrap gap-x-6 gap-y-1 text-sm text-muted-foreground">
                        <span>📅 {fmtDate(d.created_at)}</span>
                        {d.message && <span>💬 "{d.message}"</span>}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-2 flex-shrink-0 flex-wrap">
                      {d.proof_url && (
                        <Button variant="outline" size="sm" className="gap-1.5 border-blue-500/30 text-blue-500 hover:bg-blue-500/10"
                          onClick={() => setProofModal(d.proof_url)}>
                          <Eye className="h-4 w-4" /> Lihat Bukti
                        </Button>
                      )}

                      {(d.status === "pending" || d.status === "proof_uploaded") && (
                        <>
                          <Button size="sm" className="gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white"
                            onClick={() => updateDonationStatus(d.id, "verified")}>
                            <ThumbsUp className="h-4 w-4" /> Terima
                          </Button>
                          <Button size="sm" variant="destructive" className="gap-1.5"
                            onClick={() => updateDonationStatus(d.id, "rejected")}>
                            <ThumbsDown className="h-4 w-4" /> Tolak
                          </Button>
                        </>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      </div>

      {/* Proof Modal */}
      <AnimatePresence>
        {proofModal && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
            onClick={() => setProofModal(null)}>
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-2xl max-h-[80vh] w-full" onClick={(e) => e.stopPropagation()}>
              <button onClick={() => setProofModal(null)}
                className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-card border border-border flex items-center justify-center text-foreground hover:bg-muted z-10">
                <X className="h-4 w-4" />
              </button>
              <img src={proofModal} alt="Bukti Transfer" className="w-full h-auto rounded-2xl object-contain max-h-[80vh]" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
