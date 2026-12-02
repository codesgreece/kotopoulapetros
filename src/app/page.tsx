import ContactFooter from "@/components/ContactFooter";
import DeliveryPlatformsSection from "@/components/DeliveryPlatformsSection";
import HeroSection from "@/components/HeroSection";
import HistorySection from "@/components/HistorySection";
import MenuSection from "@/components/MenuSection";
import PhoneOrderSection from "@/components/PhoneOrderSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <HistorySection />
      <MenuSection />
      <PhoneOrderSection />
      <DeliveryPlatformsSection />
      <ContactFooter />
    </>
  );
}
