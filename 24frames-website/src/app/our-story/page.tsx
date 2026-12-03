import type { Metadata } from "next";
import Navigation from "@/components/layout/Navigation";
import Footer from "@/components/layout/Footer";
import OurStory from "@/components/our-story/OurStory";

export const metadata: Metadata = {
  title: "Our Story — 24 Frames Photography",
  description:
    "How Phani Gogireddy went from assistant cameraman in 2012 to building 24 Frames — the craft, the milestones, the office Manchu Manoj opened, and the people behind every frame.",
};

export default function OurStoryPage() {
  return (
    <>
      <Navigation />
      <OurStory />
      <Footer />
    </>
  );
}
