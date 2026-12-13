import ContactFooter from "@/components/ContactFooter";
import DeliveryPlatformsSection from "@/components/DeliveryPlatformsSection";
import HeroSection from "@/components/HeroSection";
import HistorySection from "@/components/HistorySection";
import MenuSection from "@/components/MenuSection";
import PhoneOrderSection from "@/components/PhoneOrderSection";
import SignatureSauceSection from "@/components/SignatureSauceSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <HistorySection />
      <SignatureSauceSection />
      <MenuSection />
      <PhoneOrderSection />
      <DeliveryPlatformsSection />
      <ContactFooter />
    </>
  );
}
