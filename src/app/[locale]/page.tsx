import Hero from "@/components/sections/Hero";
import ClientLogos from "@/components/sections/ClientLogos";
import ServicesOverview from "@/components/sections/ServicesOverview";
import Stats from "@/components/sections/Stats";
import HowWeWork from "@/components/sections/HowWeWork";
import Testimonials from "@/components/sections/Testimonials";
import CTA from "@/components/sections/CTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ClientLogos />
      <ServicesOverview />
      <Stats />
      <HowWeWork />
      <Testimonials />
      <CTA />
    </>
  );
}
