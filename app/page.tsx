import Hero from "@/components/home/Hero";
import Benefits from "@/components/home/Benefits";
import PracticeAreasGrid from "@/components/home/PracticeAreasGrid";
import Process from "@/components/home/Process";
import TeamGrid from "@/components/home/TeamGrid";
import Testimonials from "@/components/home/Testimonials";
import Locations from "@/components/home/Locations";
import FeaturedIn from "@/components/home/FeaturedIn";

export default function Home() {
  return (
    <>
      <Hero />
      <Benefits />
      <PracticeAreasGrid />
      <Process />
      <TeamGrid />
      <Testimonials />
      <Locations />
      <FeaturedIn />
    </>
  );
}
