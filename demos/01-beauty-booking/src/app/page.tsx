import Hero from "@/components/site/Hero";
import Services from "@/components/site/Services";
import HowItWorks from "@/components/site/HowItWorks";
import Masters from "@/components/site/Masters";
import Works from "@/components/site/Works";
import WhyUs from "@/components/site/WhyUs";
import Faq from "@/components/site/Faq";
import FinalCta from "@/components/site/FinalCta";
import LeadForm from "@/components/site/LeadForm";
import Contacts from "@/components/site/Contacts";

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <HowItWorks />
      <Masters />
      <Works />
      <WhyUs />
      <FinalCta />
      <Faq />
      <LeadForm />
      <Contacts />
    </>
  );
}
