import ContactFooter from "@/components/ContactFooter";
import HeroSection from "@/components/HeroSection";
import HistorySection from "@/components/HistorySection";
import MenuSection from "@/components/MenuSection";
import OccasionsSection from "@/components/OccasionsSection";
import PhoneOrderSection from "@/components/PhoneOrderSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <HistorySection />
      <MenuSection />
      <OccasionsSection />
      <PhoneOrderSection />
      <ContactFooter />
    </>
  );
}
