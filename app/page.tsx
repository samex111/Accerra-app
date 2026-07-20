import { Navbar } from "@/components/sections/Navbar";
import { Problem } from "@/components/sections/Problem";
import { Research } from "@/components/sections/Research";
import { WhatIsAceraa } from "@/components/sections/WhatIsAceraa";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { InsideAceraa } from "@/components/sections/InsideAceraa";
import { RealExample } from "@/components/sections/RealExample";
import { Principles } from "@/components/sections/Principles";
import { TheFuture } from "@/components/sections/TheFuture";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { Footer } from "@/components/sections/Footer";
import { HeroSection } from "@/components/hero";
import Image from "next/image";
import AboutWordmark from "@/components/sections/AboutAceraa";

export default function LandingPage() {
  return (
    <main className="bg-[#060810]">
      <Navbar />
      <HeroSection
        backgroundSrc="/flower-image-1.png"
        logo={
          <Image
            src="/aceraa-logo.jpeg"
            alt="Aceraa"
            fill
            className="h-10 w-10 p-2 object-contain sm:h-12 sm:w-12"
          />
        }
      />
      <Problem />
      <Research />
      <WhatIsAceraa />
      <HowItWorks />
      <InsideAceraa />
      <RealExample />
      <Principles />
      <TheFuture />
      <FinalCTA />
      <AboutWordmark />
      <Footer />
    </main>
  );
}
