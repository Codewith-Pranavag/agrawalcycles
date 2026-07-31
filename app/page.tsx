import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { About } from "@/components/sections/About";
import { ProductsCarousel } from "@/components/sections/ProductsCarousel";
import { ParallaxBanner } from "@/components/sections/ParallaxBanner";
import { PromoCards } from "@/components/sections/PromoCards";
import { ShopParts } from "@/components/sections/ShopParts";
import { Testimonials } from "@/components/sections/Testimonials";
import { BrandLogos } from "@/components/sections/BrandLogos";
import { Gallery } from "@/components/sections/Gallery";

export default function Home() {
  return (
    <main>
      <Hero />
      <Services />
      <About />
      <ProductsCarousel />
      <ParallaxBanner />
      <PromoCards />
      <ShopParts />
      <Testimonials />
      <BrandLogos />
      <Gallery />
    </main>
  );
}
