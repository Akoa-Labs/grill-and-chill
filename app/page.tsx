import Hero from "@/components/sections/Hero";
import FeaturedDishes from "@/components/sections/FeaturedDishes";
import AboutSnippet from "@/components/sections/AboutSnippet";
import Testimonials from "@/components/sections/Testimonials";
import ReservationCTA from "@/components/sections/ReservationCTA";

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedDishes />
      <AboutSnippet />
      <Testimonials />
      <ReservationCTA />
    </>
  );
}
