import Hero from "@/components/sections/Hero";
import Programmes from "@/components/sections/Programmes";
import About from "@/components/sections/About";
import WhyChooseBIC from "@/components/sections/WhyChooseBIC";
import Facilities from "@/components/sections/Facilities";
import Innovation from "@/components/sections/Innovation";
import NewsEvents from "@/components/sections/NewsEvents";
import CallToAction from "@/components/sections/CallToAction";

export default function Home() {
  return (
    <main>
      <Hero />
      <Programmes />
      <About />
      <WhyChooseBIC />
      <Facilities />
      <Innovation />
      <NewsEvents />
      <CallToAction />
    </main>
  );
}
