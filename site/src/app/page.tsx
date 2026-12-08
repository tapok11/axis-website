import Hero from "@/components/site/Hero";
import Marquee from "@/components/site/Marquee";
import Demos from "@/components/site/Demos";
import Directions from "@/components/site/Directions";
import Standard from "@/components/site/Standard";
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
      <Standard />
      <Process />
      <Faq />
      <LeadForm />
    </>
  );
}
