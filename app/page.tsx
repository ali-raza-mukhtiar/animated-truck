"use client";

import { useRef } from "react";
import { useScroll } from "framer-motion";
import Navbar from "@/components/Navbar";
import TransformerScrollCanvas from "@/components/TransformerScrollCanvas";
import TransformerExperience from "@/components/TransformerExperience";
import Footer from "@/components/Footer";
import Image from "next/image";

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <main className="bg-base-dark text-white selection:bg-accent-metal selection:text-white pt-24">
      <Navbar />

      {/* Hero Sequence Section */}
      <section ref={containerRef} className="h-[500vh] relative">
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          <TransformerScrollCanvas
            scrollYProgress={scrollYProgress}
            totalFrames={204}
            imageFolderPath="/images/transformer-sequence"
          />
          <TransformerExperience scrollYProgress={scrollYProgress} />
        </div>
      </section>

      {/* Post-Sequence Content */}
      <div className="relative z-20 bg-base-dark">
        {/* Specs Grid */}
        <section className="py-24 px-8 border-t border-white/5">
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
            <SpecItem
              label="Engineering"
              title="TITANIUM CHASSIS"
              description="Reinforced alloy frame designed for extreme stress during high-velocity transformation cycles."
            />
            <SpecItem
              label="Propulsion"
              title="ION DRIVE"
              description="High-output energy core providing over 1.2M horsepower in both vehicular and humanoid states."
            />
            <SpecItem
              label="Intelligence"
              title="A.I. NEURAL LINK"
              description="Adaptive combat heuristics that evolve frame-by-frame based on environmental feedback."
            />
          </div>
        </section>

        {/* Features / Case Study */}
        <section className="py-24 px-8 bg-neutral-carbon/20">
          <div className="max-w-4xl mx-auto space-y-16">
            <div className="space-y-4">
              <h2 className="text-4xl font-headings tracking-tight">CINEMATIC REALISM</h2>
              <p className="text-white/60 font-ui leading-relaxed text-lg max-w-2xl">
                Every frame of this sequence was captured with precision, ensuring that the heavy mechanical shifting feels grounded and aggressive. From the rotating axles to the interlocking armor plates, the detail is paramount.
              </p>
            </div>

            <div className="aspect-video w-full bg-neutral-carbon border border-white/10 relative overflow-hidden group">
              <Image
                src="/images/transformer-sequence/102.jpg"
                alt="Cinematic Realism"
                fill
                className="object-cover opacity-50 contrast-125 group-hover:scale-105 transition-transform duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-base-dark/80 to-transparent" />
              <div className="absolute inset-0 bg-accent-metal/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              <div className="absolute bottom-8 left-8 flex flex-col space-y-2">
                <span className="text-accent-metal font-headings text-xs tracking-[0.3em] uppercase">Visualizing_Core_Stability</span>
                <span className="text-white/40 text-[10px] font-ui tracking-widest">FRAME_102 // NEURAL_FEEDBACK_ACTIVE</span>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <Footer />
      </div>
    </main>
  );
}

function SpecItem({ label, title, description }: { label: string; title: string; description: string }) {
  return (
    <div className="space-y-4 border-l border-accent-metal pl-6">
      <span className="text-[10px] font-headings text-accent-metal tracking-[0.3em] uppercase">{label}</span>
      <h3 className="text-xl font-headings text-white tracking-widest">{title}</h3>
      <p className="text-white/50 text-sm font-ui leading-relaxed">
        {description}
      </p>
    </div>
  );
}
