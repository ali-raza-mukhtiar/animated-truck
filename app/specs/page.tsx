"use client";

import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Image from "next/image";
import { transformerData } from "@/data/transformerData";
import Footer from "@/components/Footer";

export default function SpecsPage() {
    return (
        <main className="bg-base-dark min-h-screen text-white pt-24 pb-12">
            <Navbar />

            <div className="max-w-7xl mx-auto px-8">
                <header className="mb-16">
                    <motion.h1
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="text-6xl font-headings tracking-tighter"
                    >
                        TECHNICAL <span className="text-accent-metal">SPECS</span>
                    </motion.h1>
                    <div className="h-1 w-24 bg-accent-metal mt-4" />
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    {/* Main Schematic (Using Frame 100 as placeholder for schematic) */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="relative aspect-video bg-neutral-carbon/10 border border-white/5 p-4 group"
                    >
                        <div className="absolute top-4 left-4 border-l border-t border-accent-metal w-8 h-8" />
                        <div className="absolute bottom-4 right-4 border-r border-b border-accent-metal w-8 h-8" />

                        <Image
                            src="/images/transformer-sequence/100.jpg"
                            alt="TR-204 Schematic"
                            fill
                            className="object-contain opacity-50 contrast-125"
                        />

                        {/* Tech Markers */}
                        <TechMarker top="20%" left="30%" label="N-LINK_CORE" />
                        <TechMarker top="60%" left="70%" label="ION_DRIVE_EXT" />
                        <TechMarker top="40%" left="50%" label="CHASSIS_FOLD_v4" />
                    </motion.div>

                    {/* Specs List */}
                    <div className="space-y-12">
                        <section>
                            <h2 className="text-accent-metal font-headings text-xs tracking-[0.4em] mb-6 uppercase">System Overview</h2>
                            <div className="grid grid-cols-2 gap-8">
                                {transformerData.stats.map((stat, i) => (
                                    <div key={i} className="border-b border-white/5 pb-4">
                                        <div className="text-[10px] text-white/40 font-headings tracking-widest uppercase mb-1">{stat.label}</div>
                                        <div className="text-2xl font-headings tracking-widest">{stat.value}</div>
                                    </div>
                                ))}
                            </div>
                        </section>

                        <section className="space-y-6">
                            <h2 className="text-accent-metal font-headings text-xs tracking-[0.4em] mb-6 uppercase">Component Breakdown</h2>
                            {[
                                { label: "ARMOR", value: "Reinforced Titanium-Cobalt Alloy" },
                                { label: "TRANS RATE", value: "3.4 Seconds (Standard)" },
                                { label: "OUTPUT", value: "Variable Peak @ 1.4GW" },
                            ].map((item, i) => (
                                <div key={i} className="flex justify-between items-center text-sm font-ui border-l-2 border-white/10 pl-4 py-2 hover:border-accent-metal transition-colors">
                                    <span className="text-white/40 tracking-widest uppercase">{item.label}</span>
                                    <span className="text-white tracking-widest">{item.value}</span>
                                </div>
                            ))}
                        </section>
                    </div>
                </div>
            </div>
            <Footer />
        </main>
    );
}

function TechMarker({ top, left, label }: { top: string, left: string, label: string }) {
    return (
        <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.5 }}
            style={{ top, left }}
            className="absolute flex items-center group cursor-crosshair"
        >
            <div className="w-3 h-3 bg-accent-metal rounded-full relative">
                <div className="absolute inset-0 bg-accent-metal rounded-full animate-ping opacity-75" />
            </div>
            <div className="ml-3 bg-base-dark/80 backdrop-blur-sm border border-accent-metal/50 px-2 py-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="text-[8px] font-headings text-white tracking-widest uppercase whitespace-nowrap">{label}</span>
            </div>
        </motion.div>
    );
}
