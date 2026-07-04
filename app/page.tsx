import Hero from "@/components/Hero";
import WhatIsLeadGen from "@/components/WhatIsLeadGen";
import HowItWorks from "@/components/HowItWorks";
import LeadSources from "@/components/LeadSources";
import WhyUs from "@/components/WhyUs";
import Pricing from "@/components/Pricing";
import LeadForm from "@/components/LeadForm";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col">
      <Hero />
      <WhatIsLeadGen />
      <HowItWorks />
      <LeadSources />
      <WhyUs />
      <Pricing />
      <LeadForm />
      <Footer />
    </main>
  );
}
