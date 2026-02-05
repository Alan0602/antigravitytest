import HeroScrollyTelling from "@/components/HeroScrollyTelling";
import Vision from "@/components/Vision";
import Technology from "@/components/Technology";
import Experience from "@/components/Experience";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="bg-background">
      <HeroScrollyTelling />
      <Vision />
      <Technology />
      <Experience />
      <Footer />
    </main>
  );
}
