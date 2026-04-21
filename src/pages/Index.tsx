import HeroSection from "@/components/home/HeroSection";
import BookingBar from "@/components/home/BookingBar";
import ActivitiesSection from "@/components/home/ActivitiesSection";
import FeaturesSection from "@/components/home/FeaturesSection";
import WhyChooseSection from "@/components/home/WhyChooseSection";
import HorsesSection from "@/components/home/HorsesSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import NewsletterSection from "@/components/home/NewsletterSection";
import CtaSection from "@/components/home/CtaSection";

export default function Index() {
  return (
    <div className="min-h-screen overflow-hidden">
      <HeroSection />
      <BookingBar />
      <ActivitiesSection />
      <WhyChooseSection />
      <HorsesSection />
      <FeaturesSection />
      <TestimonialsSection />
      <NewsletterSection />
      <CtaSection />
    </div>
  );
}
