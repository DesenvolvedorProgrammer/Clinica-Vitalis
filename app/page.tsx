import { FloatingWhatsApp } from "@/components/layout/floating-whatsapp";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { MobileBottomCTA } from "@/components/layout/mobile-bottom-cta";
import { TopBar } from "@/components/layout/top-bar";
import { AppointmentSection } from "@/components/sections/appointment-section";
import { DoctorsSection } from "@/components/sections/doctors-section";
import { FAQSection } from "@/components/sections/faq-section";
import { FinalCTASection } from "@/components/sections/final-cta-section";
import { HeroSection } from "@/components/sections/hero-section";
import { InsuranceSection } from "@/components/sections/insurance-section";
import { LocationSection } from "@/components/sections/location-section";
import { NumbersSection } from "@/components/sections/numbers-section";
import { PatientJourneySection } from "@/components/sections/patient-journey-section";
import { SpecialtiesSection } from "@/components/sections/specialties-section";
import { TechnologySection } from "@/components/sections/technology-section";
import { TestimonialsSection } from "@/components/sections/testimonials-section";
import { TrustBarSection } from "@/components/sections/trust-bar-section";
import { ValuePropositionSection } from "@/components/sections/value-proposition-section";
import { medicalBusinessJsonLd } from "@/lib/seo";

export default function Home() {
  const jsonLd = medicalBusinessJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <TopBar />
      <Header />
      <main>
        <HeroSection />
        <TrustBarSection />
        <ValuePropositionSection />
        <SpecialtiesSection />
        <PatientJourneySection />
        <DoctorsSection />
        <TechnologySection />
        <InsuranceSection />
        <TestimonialsSection />
        <NumbersSection />
        <AppointmentSection />
        <LocationSection />
        <FAQSection />
        <FinalCTASection />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <MobileBottomCTA />
    </>
  );
}
