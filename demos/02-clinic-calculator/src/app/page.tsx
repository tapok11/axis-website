import Hero from "@/components/site/Hero";
import ServicesGrid from "@/components/site/ServicesGrid";
import CalcSection from "@/components/site/CalcSection";
import Trust from "@/components/site/Trust";
import HowItWorks from "@/components/site/HowItWorks";
import Doctors from "@/components/site/Doctors";
import Works from "@/components/site/Works";
import Faq from "@/components/site/Faq";
import LeadForm from "@/components/site/LeadForm";
import Contacts from "@/components/site/Contacts";

export default function Home() {
  return (
    <>
      <Hero />
      <ServicesGrid />
      <CalcSection />
      <Trust />
      <HowItWorks />
      <Doctors />
      <Works />
      <Faq />
      <LeadForm />
      <Contacts />
    </>
  );
}
