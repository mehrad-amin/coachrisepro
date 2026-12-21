import Navbar from "@/components/navigation/Navbar";
import HeroSection from "@/components/sections/HeroSection";
import ChallengeSection from "@/components/sections/ChallengeSection";
import WhoWeServeSection from "@/components/sections/WhoWeServeSection";
import CapabilitiesSection from "@/components/sections/CapabilitiesSection";
import WhyCoachRiseSection from "@/components/sections/WhyCoachRiseSection";
import ProcessSection from "@/components/sections/ProcessSection";
import FaqSection from "@/components/sections/FaqSection";
import InquirySection from "@/components/sections/InquirySection";
import FooterSection from "@/components/sections/FooterSection";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <ChallengeSection />
        <WhoWeServeSection />
        <CapabilitiesSection />
        <WhyCoachRiseSection />
        <ProcessSection />
        <FaqSection />
        <InquirySection />
      </main>
      <FooterSection />
    </>
  );
}
