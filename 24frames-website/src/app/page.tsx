import Navigation from "@/components/layout/Navigation";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/homepage/HeroSection";
import VowsSection from "@/components/homepage/VowsSection";
import TheCollection from "@/components/homepage/TheCollection";
import FounderRecognitionSection from "@/components/homepage/FounderRecognitionSection";
import AsSeenInStrip from "@/components/homepage/AsSeenInStrip";
import ClientGalleryExperience from "@/components/homepage/ClientGalleryExperience";
import InvitationCTA from "@/components/homepage/InvitationCTA";
import HomePreloader from "@/components/homepage/HomePreloader";
import Ornament from "@/components/ui/Ornament";

export default function HomePage() {
  return (
    <>
      <HomePreloader />
      <Navigation />
      <main>
        {/* The First Frame (Cinematic Hero Opening) */}
        <HeroSection />

        {/* The Vows — six client wedding stories and the wedding film */}
        <VowsSection />

        {/* The Collection (Curated Disciplines of Optics) */}
        <TheCollection />

        <Ornament label="The Artist" />

        {/* The Artist & Visionary (Phani Gogireddy Exact Reference Composition) */}
        <FounderRecognitionSection />

        {/* Media Recognition & Publication Strip */}
        <AsSeenInStrip />

        <Ornament label="For our clients" />

        {/* Royal Palace Client Suite — The 24 Frames Client Gallery Experience */}
        <ClientGalleryExperience />

        <Ornament />

        {/* The Lasting Frame (Invitation & Conversation) */}
        <InvitationCTA />
      </main>
      <Footer />
    </>
  );
}
