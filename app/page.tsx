import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { MarqueeBanner } from "@/components/marquee-banner";
import { WildlifeSection } from "@/components/wildlife-section";
import { TrailsSection } from "@/components/trails-section";
import { VisitorChart } from "@/components/visitor-chart";
import { BookingForm } from "@/components/booking-form";
import { FaqSection } from "@/components/faq-section";
import { Footer } from "@/components/footer";

export default function Page() {
  return (
    <main>
      <Navbar />
      <Hero />
      <MarqueeBanner />
      <WildlifeSection />
      <TrailsSection />
      <VisitorChart />
      <BookingForm />
      <FaqSection />
      <Footer />
    </main>
  );
}
