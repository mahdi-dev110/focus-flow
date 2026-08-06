import CTA from "@/components/CTA";
import Faq from "@/components/FAQ";
import Features from "@/components/features";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/Howitworks";
import Pricing from "@/components/Pricing";
import Statistics from "@/components/Statistics";
import Testimonials from "@/components/testinomial.jsx";

function Home() {
  return (<>
    <Hero />
    <Features />
    <HowItWorks />
    <Statistics />
    <Pricing />
    <Testimonials />
    <Faq />
    <CTA />
  </>
  )
}

export default Home;