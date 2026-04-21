import { useLanguage } from "@/contexts/LanguageContext";
import { useAuth } from "@/contexts/AuthContext";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X, Globe, LogOut, User, LayoutDashboard, Shield, ChevronDown } from "lucide-react";
import { useState } from "react";
import logo from "@/assets/logo.jpeg";

const navItems = [
  { key: "nav.home", path: "/" },
  { key: "nav.booking", path: "/booking" },
  { key: "nav.stable", path: "/stable" },
  { key: "nav.charity", path: "/charity" },
];

export default function Navbar() {
  const { t, lang, setLang } = useLanguage();
  const { user, isAdmin, signOut } = useAuth();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50">
      <div className="max-w-7xl mx-auto px-4 md:px-8 pt-4">
        <div className="bg-card/80 backdrop-blur-xl rounded-2xl border border-border/40 px-5 h-14 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <img src={logo} alt="Saiga Stable" className="h-8 w-8 rounded-xl object-cover" />
            <span className="text-lg font-bold text-foreground italic">Saiga Stable.</span>
          </Link>

          <div className="hidden lg:flex items-center gap-0.5 bg-secondary/60 rounded-full px-1 py-1">
            {navItems.map((item) => (
              <Link key={item.key} to={item.path}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                  location.pathname === item.path
                    ? "bg-foreground text-background"
                    : "text-muted-foreground hover:text-foreground"
                }`}>{t(item.key)}</Link>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <div className="relative">
              <button onClick={() => setLangOpen(!langOpen)}
                className="flex items-center gap-1 px-2 py-1.5 rounded-xl text-sm text-muted-foreground hover:text-foreground transition-colors">
                <Globe className="h-4 w-4" />
                <span className="hidden sm:inline text-xs font-medium">{lang === "id" ? "ID" : "EN"}</span>
                <ChevronDown className="h-3 w-3" />
              </button>
              {langOpen && (
                <div className="absolute right-0 top-full mt-2 bg-card border border-border rounded-xl shadow-elevated overflow-hidden min-w-[140px] z-50">
                  <button onClick={() => { setLang("id"); setLangOpen(false); }}
                    className={`w-full px-4 py-2.5 text-sm text-left hover:bg-muted transition-colors ${lang === "id" ? "text-primary font-semibold" : "text-foreground"}`}>
                    🇮🇩 Indonesia
                  </button>
                  <button onClick={() => { setLang("en"); setLangOpen(false); }}
                    className={`w-full px-4 py-2.5 text-sm text-left hover:bg-muted transition-colors ${lang === "en" ? "text-primary font-semibold" : "text-foreground"}`}>
                    🇬🇧 English
                  </button>
                </div>
              )}
            </div>

            {user ? (
              <div className="relative">
                <button onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold hover:bg-primary/20 transition-colors">
                  <User className="h-4 w-4" />
                  <span className="hidden sm:inline max-w-[100px] truncate">{user.email?.split("@")[0]}</span>
                </button>
                {userMenuOpen && (
                  <div className="absolute right-0 top-full mt-2 bg-card border border-border rounded-xl shadow-elevated overflow-hidden min-w-[180px] z-50">
                    <Link to="/dashboard" onClick={() => setUserMenuOpen(false)}
                      className="w-full px-4 py-2.5 text-sm text-left hover:bg-muted transition-colors flex items-center gap-2">
                      <LayoutDashboard className="h-4 w-4" /> Dashboard
                    </Link>
                    {isAdmin && (
                      <Link to="/admin" onClick={() => setUserMenuOpen(false)}
                        className="w-full px-4 py-2.5 text-sm text-left hover:bg-muted transition-colors flex items-center gap-2 text-primary">
                        <Shield className="h-4 w-4" /> Admin Panel
                      </Link>
                    )}
                    <button onClick={() => { signOut(); setUserMenuOpen(false); }}
                      className="w-full px-4 py-2.5 text-sm text-left hover:bg-muted transition-colors text-destructive flex items-center gap-2">
                      <LogOut className="h-4 w-4" /> Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Button variant="hero" size="default" className="hidden sm:inline-flex rounded-full px-6" asChild>
                <Link to="/auth">{t("nav.login")}</Link>
              </Button>
            )}

            <button className="lg:hidden p-2 rounded-xl hover:bg-muted transition-colors"
              onClick={() => setMobileOpen(!mobileOpen)}>
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="lg:hidden bg-card rounded-2xl shadow-elevated mt-2 p-4 space-y-1 border border-border/40">
            {navItems.map((item) => (
              <Link key={item.key} to={item.path} onClick={() => setMobileOpen(false)}
                className={`block px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                  location.pathname === item.path ? "bg-primary/10 text-primary" : "text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}>{t(item.key)}</Link>
            ))}
            {user && (
              <>
                <Link to="/dashboard" onClick={() => setMobileOpen(false)}
                  className="block px-4 py-3 rounded-xl text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted">
                  Dashboard
                </Link>
                {isAdmin && (
                  <Link to="/admin" onClick={() => setMobileOpen(false)}
                    className="block px-4 py-3 rounded-xl text-sm font-medium text-primary hover:bg-primary/10">
                    Admin Panel
                  </Link>
                )}
              </>
            )}
            {!user && (
              <Button variant="hero" size="lg" className="w-full mt-2 rounded-full" asChild>
                <Link to="/auth" onClick={() => setMobileOpen(false)}>{t("nav.login")}</Link>
              </Button>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
