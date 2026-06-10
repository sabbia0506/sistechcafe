import HeroSection from "@/components/HeroSection";
import MarqueePromo from "@/components/MarqueePromo";
import HomeHighlights from "@/components/HomeHighlights";
import FallingPetals from "@/components/FallingPetals";

export default function Home() {
  return (
    <div className="pt-16">
      <FallingPetals />
      <HeroSection />
      <MarqueePromo />
      <HomeHighlights />
    </div>
  );
}