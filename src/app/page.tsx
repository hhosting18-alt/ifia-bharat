import HeroBanner from "@/components/hero-banner";
import HighlightsSection from "@/components/highlights-section";
import GiicSection from "@/components/giic-section";
import WhyChooseSection from "@/components/why-choose-section";
import PathwaysSection from "@/components/pathways-section";

export const metadata = {
  title: "IFIA Bharat - Empowering Indian Innovators",
  description:
    "IFIA Bharat is dedicated to fostering innovation and elevating India's global presence in the realm of invention through comprehensive support, mentorship, and networking opportunities.",
};

export default function Home() {
  return (
    <main>
      <HeroBanner />
      <HighlightsSection />
      <GiicSection />
      <WhyChooseSection />
      <PathwaysSection />
    </main>
  );
}
