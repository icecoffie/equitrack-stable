import { createContext, useContext, useState, ReactNode } from "react";

type Lang = "id" | "en";

interface LanguageContextType {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (key: string) => string;
}

const translations: Record<string, Record<Lang, string>> = {
  // Navbar
  "nav.home": { id: "Beranda", en: "Home" },
  "nav.booking": { id: "Booking", en: "Booking" },
  "nav.stable": { id: "Info Stable", en: "Stable Info" },
  "nav.shop": { id: "Toko", en: "Shop" },
  "nav.charity": { id: "Charity", en: "Charity" },
  "nav.transport": { id: "Transport", en: "Transport" },
  "nav.profile": { id: "Profil", en: "Profile" },
  "nav.login": { id: "Masuk", en: "Login" },
  "nav.register": { id: "Daftar", en: "Register" },

  // Hero
  "hero.headline": { id: "Kelola Stable Anda Lebih Mudah", en: "Manage Your Stable with Ease" },
  "hero.subheadline": { id: "Platform manajemen stable terintegrasi untuk booking, transport, charity, dan kebutuhan berkuda.", en: "Integrated stable management platform for booking, transport, charity, and all equestrian needs." },
  "hero.cta": { id: "Mulai Sekarang", en: "Get Started" },

  // Booking Widget
  "booking.activity": { id: "Aktivitas", en: "Activity" },
  "booking.activity.placeholder": { id: "Pilih aktivitas", en: "Choose activity" },
  "booking.date": { id: "Tanggal", en: "Date" },
  "booking.date.placeholder": { id: "Pilih tanggal", en: "Choose date" },
  "booking.people": { id: "Jumlah Orang", en: "People" },
  "booking.people.placeholder": { id: "Berapa orang?", en: "How many?" },
  "booking.search": { id: "Cari", en: "Search" },
  "booking.riding": { id: "Berkuda", en: "Horse Riding" },
  "booking.archery": { id: "Panahan", en: "Archery" },
  "booking.hba": { id: "Horseback Archery", en: "Horseback Archery" },

  // Sections
  "section.booking.title": { id: "Booking Aktivitas", en: "Book Activities" },
  "section.booking.desc": { id: "Pilih pengalaman berkuda terbaik untuk Anda", en: "Choose the best riding experience for you" },
  "section.shop.title": { id: "Toko Perlengkapan", en: "Equipment Shop" },
  "section.shop.desc": { id: "Peralatan berkuda berkualitas tinggi", en: "High quality equestrian equipment" },
  "section.charity.title": { id: "Donasi Wortel", en: "Carrot Charity" },
  "section.charity.desc": { id: "Bantu kami merawat kuda-kuda di stable", en: "Help us care for the horses at the stable" },
  "section.transport.title": { id: "Transport Kuda", en: "Horse Transport" },
  "section.transport.desc": { id: "Layanan transportasi kuda profesional", en: "Professional horse transport services" },
  "section.stable.title": { id: "Tentang Stable", en: "About the Stable" },
  "section.stable.desc": { id: "Kenali lebih dekat fasilitas kami", en: "Get to know our facilities" },

  // Booking page
  "booking.title": { id: "Booking Aktivitas", en: "Book Activities" },
  "booking.level": { id: "Level Pengalaman", en: "Experience Level" },
  "booking.level.beginner": { id: "Pemula", en: "Beginner" },
  "booking.level.intermediate": { id: "Menengah", en: "Intermediate" },
  "booking.level.advanced": { id: "Lanjutan", en: "Advanced" },
  "booking.notes": { id: "Catatan", en: "Notes" },
  "booking.submit": { id: "Pesan Sekarang", en: "Book Now" },
  "booking.time": { id: "Waktu", en: "Time" },

  // Shop
  "shop.addToCart": { id: "Tambah ke Keranjang", en: "Add to Cart" },
  "shop.cart": { id: "Keranjang", en: "Cart" },
  "shop.checkout": { id: "Checkout", en: "Checkout" },
  "shop.total": { id: "Total", en: "Total" },
  "shop.empty": { id: "Keranjang kosong", en: "Cart is empty" },

  // Charity
  "charity.donate": { id: "Donasi Sekarang", en: "Donate Now" },
  "charity.progress": { id: "Progress Donasi", en: "Donation Progress" },
  "charity.goal": { id: "Target", en: "Goal" },
  "charity.raised": { id: "Terkumpul", en: "Raised" },

  // Transport
  "transport.pickup": { id: "Lokasi Penjemputan", en: "Pickup Location" },
  "transport.destination": { id: "Tujuan", en: "Destination" },
  "transport.horseType": { id: "Jenis Kuda", en: "Horse Type" },
  "transport.date": { id: "Tanggal Transport", en: "Transport Date" },
  "transport.submit": { id: "Ajukan Permintaan", en: "Submit Request" },

  // Footer
  "footer.rights": { id: "Hak cipta dilindungi.", en: "All rights reserved." },

  // Common
  "common.viewAll": { id: "Lihat Semua", en: "View All" },
  "common.learnMore": { id: "Selengkapnya", en: "Learn More" },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("id");

  const t = (key: string): string => {
    return translations[key]?.[lang] || key;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used within LanguageProvider");
  return context;
}
