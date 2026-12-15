import Hero from "@/components/site/Hero";
import Marquee from "@/components/site/Marquee";
import Demos from "@/components/site/Demos";
import Directions from "@/components/site/Directions";
import Pricing from "@/components/site/Pricing";
import Guarantees from "@/components/site/Guarantees";
import Process from "@/components/site/Process";
import Faq from "@/components/site/Faq";
import LeadForm from "@/components/site/LeadForm";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <Demos />
      <Directions />
      <Pricing />
      <Guarantees />
      <Process />
      <Faq />
      <LeadForm />
    </>
  );
}
