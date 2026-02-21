"use client";

import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function AboutPage() {
    return (
        <main className="bg-base-dark min-h-screen text-white pt-24 pb-12 overflow-hidden selection:bg-accent-metal selection:text-white">
            <Navbar />

            <div className="max-w-4xl mx-auto px-8 relative">
                {/* Background Decorative Text */}
                <div className="absolute top-0 right-0 -translate-y-12 translate-x-24 opacity-[0.02] pointer-events-none">
                    <span className="text-[20rem] font-headings tracking-tighter leading-none select-none">TR_204</span>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-12 relative z-10"
                >
                    <header className="space-y-4">
                        <h1 className="text-6xl md:text-8xl font-headings tracking-tighter leading-none">
                            THE <span className="text-accent-metal">VISION</span>
                        </h1>
                        <p className="text-white/40 font-headings text-sm tracking-[0.5em] uppercase">Cinematic Direction // Sequence Analysis</p>
                    </header>

                    <section className="space-y-8 max-w-2xl">
                        <p className="text-xl md:text-2xl font-ui leading-relaxed text-white/80">
                            The TR-204 showcase is a tribute to mechanical complexity and cinematic tension. Our goal was to blend traditional scrollytelling with high-performance canvas rendering to create a tactile, aggressive experience.
                        </p>

                        <div className="h-[1px] w-full bg-gradient-to-r from-accent-metal to-transparent" />

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 font-ui text-white/60 leading-relaxed">
                            <div className="space-y-4">
                                <h3 className="text-white font-headings text-xs tracking-widest uppercase">The Process</h3>
                                <p>
                                    Every frame in the 204-image sequence was carefully processed to maintain visual fidelity while optimizing for web delivery. The scroll-mapped synchronization allows users to study the intricate folding of armor plates at their own pace.
                                </p>
                            </div>
                            <div className="space-y-4">
                                <h3 className="text-white font-headings text-xs tracking-widest uppercase">The Direction</h3>
                                <p>
                                    We chose a base-dark aesthetic contrasted with deep metallic red to evoke a sense of military precision and futuristic aggression. The HUD overlay provides a layer of data-driven storytelling without distracting from the main transformation.
                                </p>
                            </div>
                        </div>
                    </section>

                    <footer className="pt-24 pb-12">
                        <motion.div
                            whileHover={{ scale: 1.02 }}
                            className="inline-block border border-white/5 p-8 bg-neutral-carbon/10 group cursor-none"
                        >
                            <div className="flex flex-col space-y-2">
                                <span className="text-[10px] font-headings text-accent-metal tracking-widest uppercase">Lead Designer</span>
                                <span className="text-2xl font-headings tracking-widest">A. ANTIGRAVITY</span>
                                <span className="text-[10px] font-ui text-white/30 tracking-[0.3em] uppercase">Deepmind // Advanced Agentic Coding</span>
                            </div>
                        </motion.div>
                    </footer>
                </motion.div>
            </div>

            {/* Cursor Follower (Optional aesthetic) */}
            <motion.div
                className="fixed top-0 left-0 w-8 h-8 pointer-events-none z-[100] mix-blend-difference border border-white/50 rounded-full"
                style={{ x: 0, y: 0 }} // Simplified for now
            />
            <Footer />
        </main>
    );
}
