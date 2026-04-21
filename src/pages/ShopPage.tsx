import { useLanguage } from "@/contexts/LanguageContext";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { Plus, Minus, ShoppingCart, X, MessageCircle } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import iconShop from "@/assets/icon-shop.png";

interface Product {
  id: string;
  name: string;
  name_en: string | null;
  description: string | null;
  price: number;
  stock: number;
  image_url: string | null;
}

interface CartItem extends Product { qty: number; }

const WA_NUMBER = "6281234567890"; // ganti dengan nomor WA Equitrack

export default function ShopPage() {
  const { t, lang } = useLanguage();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [products, setProducts] = useState<Product[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);

  useEffect(() => {
    supabase.from("products").select("*").eq("is_active", true).then(({ data }) => {
      if (data) setProducts(data);
    });
  }, []);

  const addToCart = (p: Product) => {
    setCart((prev) => {
      const ex = prev.find((c) => c.id === p.id);
      if (ex) return prev.map((c) => c.id === p.id ? { ...c, qty: c.qty + 1 } : c);
      return [...prev, { ...p, qty: 1 }];
    });
    toast.success("Ditambahkan ke keranjang!");
  };

  const updateQty = (id: string, d: number) => {
    setCart((prev) => prev.map((c) => c.id === id ? { ...c, qty: Math.max(0, c.qty + d) } : c).filter((c) => c.qty > 0));
  };

  const total = cart.reduce((s, c) => s + c.price * c.qty, 0);
  const cartCount = cart.reduce((s, c) => s + c.qty, 0);
  const fmt = (n: number) => new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", minimumFractionDigits: 0 }).format(n);
  const getName = (p: Product) => lang === "en" && p.name_en ? p.name_en : p.name;

  const handleCheckoutWA = async () => {
    if (!user) { navigate("/auth"); return; }

    // Save order to DB
    const { data: order, error } = await supabase.from("orders").insert({
      user_id: user.id, total_amount: total, status: "pending",
    }).select().single();

    if (error || !order) { toast.error("Gagal membuat order"); return; }

    const items = cart.map((c) => ({ order_id: order.id, product_id: c.id, quantity: c.qty, price: c.price }));
    await supabase.from("order_items").insert(items);

    // Build WA message
    const itemLines = cart.map((c) => `• ${getName(c)} x${c.qty} = ${fmt(c.price * c.qty)}`).join("\n");
    const msg = encodeURIComponent(
      `🐴 *Order dari Saiga Stable Shop*\n\nHalo, saya ingin memesan:\n\n${cart.map((c) => `• ${getName(c)} x${c.qty} = ${fmt(c.price * c.qty)}`).join("\n")}\n\n*Total: ${fmt(total)}*\n\nOrder ID: ${order.id}\nNama: ${user.email}\n\nTerima kasih! 🙏`
    );
    window.open(`https://wa.me/${WA_NUMBER}?text=${msg}`, "_blank");

    toast.success("Order berhasil! Lanjutkan di WhatsApp 🎉");
    setCart([]);
    setCartOpen(false);
  };

  return (
    <div className="min-h-screen pt-24 pb-16 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <img src={iconShop} alt="" className="w-14 h-14 drop-shadow-lg" />
            <div>
              <h1 className="text-3xl font-extrabold">{t("section.shop.title")}</h1>
              <p className="text-muted-foreground">{t("section.shop.desc")}</p>
            </div>
          </div>
          <button onClick={() => setCartOpen(!cartOpen)}
            className="relative p-3 rounded-2xl bg-card shadow-card hover:shadow-elevated transition-all">
            <ShoppingCart className="w-6 h-6" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 gradient-primary rounded-full text-xs text-primary-foreground flex items-center justify-center font-bold">{cartCount}</span>
            )}
          </button>
        </div>

        <div className="flex gap-8">
          <div className="flex-1 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((p, i) => (
              <motion.div key={p.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}
                className="bg-card rounded-3xl shadow-card hover:shadow-elevated transition-all duration-300 overflow-hidden group hover:-translate-y-2">
                <div className="h-48 bg-secondary/40 flex items-center justify-center overflow-hidden">
                  {p.image_url ? (
                    <img src={p.image_url} alt={getName(p)} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
                  ) : (
                    <span className="text-6xl">📦</span>
                  )}
                </div>
                <div className="p-5">
                  <h3 className="font-bold mb-1">{getName(p)}</h3>
                  <p className="text-xs text-muted-foreground mb-2 line-clamp-2">{p.description}</p>
                  <p className="text-primary font-bold text-lg mb-1">{fmt(p.price)}</p>
                  <p className="text-xs text-muted-foreground mb-3">Stok: {p.stock}</p>
                  <Button variant="hero" size="default" className="w-full" onClick={() => addToCart(p)} disabled={p.stock === 0}>
                    {p.stock === 0 ? "Habis" : t("shop.addToCart")}
                  </Button>
                </div>
              </motion.div>
            ))}
            {products.length === 0 && (
              <div className="col-span-full text-center py-20 text-muted-foreground">
                <ShoppingCart className="h-16 w-16 mx-auto mb-4 opacity-30" />
                <p className="text-lg font-semibold">Belum ada produk</p>
              </div>
            )}
          </div>

          {/* Desktop Cart Sidebar */}
          <AnimatePresence>
            {cartOpen && (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} className="w-80 shrink-0 hidden lg:block">
                <div className="bg-card rounded-3xl shadow-elevated p-6 sticky top-24">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-bold text-lg">{t("shop.cart")}</h3>
                    <button onClick={() => setCartOpen(false)} className="p-1 rounded-lg hover:bg-muted"><X className="h-4 w-4" /></button>
                  </div>
                  {cart.length === 0 ? <p className="text-sm text-muted-foreground">{t("shop.empty")}</p> : (
                    <div className="space-y-3">
                      {cart.map((c) => (
                        <div key={c.id} className="flex items-center gap-3 p-3 rounded-xl bg-secondary/30">
                          <div className="w-12 h-12 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                            {c.image_url ? <img src={c.image_url} alt="" className="w-full h-full object-cover" /> : <span className="flex items-center justify-center w-full h-full text-xl">📦</span>}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-semibold truncate">{getName(c)}</p>
                            <p className="text-xs text-muted-foreground">{fmt(c.price)}</p>
                          </div>
                          <div className="flex items-center gap-1">
                            <button onClick={() => updateQty(c.id, -1)} className="p-1 rounded-lg hover:bg-muted"><Minus className="h-3 w-3" /></button>
                            <span className="text-sm font-bold w-6 text-center">{c.qty}</span>
                            <button onClick={() => updateQty(c.id, 1)} className="p-1 rounded-lg hover:bg-muted"><Plus className="h-3 w-3" /></button>
                          </div>
                        </div>
                      ))}
                      <div className="border-t border-border pt-3 flex justify-between font-bold">
                        <span>{t("shop.total")}</span>
                        <span className="text-primary">{fmt(total)}</span>
                      </div>
                      <Button variant="hero" size="lg" className="w-full gap-2" onClick={handleCheckoutWA}>
                        <MessageCircle className="h-4 w-4" /> Checkout via WhatsApp
                      </Button>
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Mobile Cart Bottom Sheet */}
        <AnimatePresence>
          {cartOpen && cart.length > 0 && (
            <motion.div initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }}
              className="fixed bottom-0 left-0 right-0 bg-card rounded-t-3xl shadow-float p-6 lg:hidden z-50 max-h-[70vh] overflow-y-auto">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-lg">{t("shop.cart")} ({cartCount})</h3>
                <button onClick={() => setCartOpen(false)} className="p-2 rounded-xl hover:bg-muted"><X className="h-5 w-5" /></button>
              </div>
              <div className="space-y-3 mb-4">
                {cart.map((c) => (
                  <div key={c.id} className="flex items-center gap-3 p-3 rounded-xl bg-secondary/30">
                    <div className="w-10 h-10 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                      {c.image_url ? <img src={c.image_url} alt="" className="w-full h-full object-cover" /> : <span className="flex items-center justify-center w-full h-full">📦</span>}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold truncate">{getName(c)}</p>
                      <p className="text-xs text-muted-foreground">{fmt(c.price * c.qty)}</p>
                    </div>
                    <div className="flex items-center gap-1">
                      <button onClick={() => updateQty(c.id, -1)} className="p-1 rounded-lg hover:bg-muted"><Minus className="h-3 w-3" /></button>
                      <span className="text-sm font-bold w-6 text-center">{c.qty}</span>
                      <button onClick={() => updateQty(c.id, 1)} className="p-1 rounded-lg hover:bg-muted"><Plus className="h-3 w-3" /></button>
                    </div>
                  </div>
                ))}
              </div>
              <div className="border-t border-border pt-3 flex justify-between font-bold mb-4">
                <span>{t("shop.total")}</span>
                <span className="text-primary">{fmt(total)}</span>
              </div>
              <Button variant="hero" size="xl" className="w-full gap-2" onClick={handleCheckoutWA}>
                <MessageCircle className="h-5 w-5" /> Checkout via WhatsApp
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
