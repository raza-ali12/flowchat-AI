import { Navbar } from "@/components/navbar";
import { LandingHero } from "@/components/landing-hero";
import { FeaturesSection } from "@/components/features-section";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-background relative overflow-hidden selection:bg-primary/30 selection:text-primary">
      {/* Dynamic Background Elements */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 rounded-full blur-[120px] mix-blend-screen" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-500/20 rounded-full blur-[120px] mix-blend-screen" />
      </div>

      <Navbar />
      
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen w-full">
        <LandingHero />
        <FeaturesSection />
      </div>

      <Footer />
    </main>
  );
}
