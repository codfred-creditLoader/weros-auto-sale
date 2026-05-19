import { HeroSlider } from "@/components/home/HeroSlider";
import { PriceSidebarAndCarousel } from "@/components/home/PriceSidebarAndCarousel";
import { ShopByMake } from "@/components/home/ShopByMake";
import { WelcomeSplit } from "@/components/home/WelcomeSplit";
import { ApplyBanner } from "@/components/home/ApplyBanner";

export default function HomePage() {
  return (
    <>
      <HeroSlider />
      <PriceSidebarAndCarousel />
      <ShopByMake />
      <WelcomeSplit />
      <ApplyBanner />
    </>
  );
}
