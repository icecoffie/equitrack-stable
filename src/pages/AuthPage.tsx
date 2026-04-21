import { useLanguage } from "@/contexts/LanguageContext";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import logo from "@/assets/logo.jpeg";

export default function AuthPage() {
  const { t } = useLanguage();
  const { signIn, signUp } = useAuth();
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({ email: "", password: "", fullName: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    if (isLogin) {
      const { error } = await signIn(form.email, form.password);
      if (error) setError(error.message);
      else navigate("/dashboard");
    } else {
      const { error } = await signUp(form.email, form.password, form.fullName);
      if (error) setError(error.message);
      else setSuccess("Registrasi berhasil! Cek email Anda untuk verifikasi.");
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen pt-24 pb-16 px-4 flex items-center justify-center">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md">
        <div className="bg-card rounded-3xl shadow-elevated p-8">
          <div className="text-center mb-6">
            <img src={logo} alt="EquiTrack" className="h-16 w-16 rounded-2xl mx-auto mb-4 object-cover" />
            <h1 className="text-2xl font-extrabold">{isLogin ? t("nav.login") : t("nav.register")}</h1>
          </div>

          {error && <div className="bg-destructive/10 text-destructive rounded-xl p-3 text-sm mb-4">{error}</div>}
          {success && <div className="bg-primary/10 text-primary rounded-xl p-3 text-sm mb-4">{success}</div>}

          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <div>
                <label className="text-sm font-semibold mb-1 block">Nama Lengkap</label>
                <input required value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  className="w-full h-12 px-4 rounded-xl bg-secondary/30 border border-border focus:border-primary focus:bg-card outline-none transition-colors" />
              </div>
            )}
            <div>
              <label className="text-sm font-semibold mb-1 block">Email</label>
              <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full h-12 px-4 rounded-xl bg-secondary/30 border border-border focus:border-primary focus:bg-card outline-none transition-colors" />
            </div>
            <div>
              <label className="text-sm font-semibold mb-1 block">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  minLength={6}
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  className="w-full h-12 px-4 pr-12 rounded-xl bg-secondary/30 border border-border focus:border-primary focus:bg-card outline-none transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-muted-foreground hover:text-foreground transition-colors"
                  tabIndex={-1}
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>
            <Button variant="hero" size="xl" type="submit" className="w-full" disabled={loading}>
              {loading ? "..." : isLogin ? t("nav.login") : t("nav.register")}
            </Button>
          </form>

          <p className="text-center text-sm text-muted-foreground mt-4">
            {isLogin ? "Belum punya akun?" : "Sudah punya akun?"}{" "}
            <button onClick={() => { setIsLogin(!isLogin); setError(""); setSuccess(""); }}
              className="text-primary font-semibold hover:underline">
              {isLogin ? t("nav.register") : t("nav.login")}
            </button>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
