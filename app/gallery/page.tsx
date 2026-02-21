"use client";

import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Image from "next/image";
import Footer from "@/components/Footer";

const galleryImages = [
    { src: "/images/transformer-sequence/1.jpg", title: "VEHICLE MODE", description: "Standard tactical transport configuration." },
    { src: "/images/transformer-sequence/50.jpg", title: "SEQUENCE START", description: "Initial hydraulic activation and chassis separation." },
    { src: "/images/transformer-sequence/100.jpg", title: "MID-TRANSFORMATION", description: "Peak mechanical shifting and core exposure." },
    { src: "/images/transformer-sequence/150.jpg", title: "STABILIZATION", description: "Humanoid frame assembly and armor plating lock-in." },
    { src: "/images/transformer-sequence/204.jpg", title: "HUMANOID MODE", description: "Final engagement. TR-204 unit fully active." },
    { src: "/images/transformer-sequence/120.jpg", title: "AXLE ROTATION", description: "Detailed view of the drive-train reconfiguration." },
];

export default function GalleryPage() {
    return (
        <main className="bg-base-dark min-h-screen text-white pt-24 pb-12">
            <Navbar />

            <div className="max-w-7xl mx-auto px-8">
                <header className="mb-16 space-y-4">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-5xl font-headings tracking-tighter"
                    >
                        VISUAL <span className="text-accent-metal">ARCHIVE</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="text-white/50 font-ui tracking-widest uppercase text-xs"
                    >
                        Detailed frame capture of the TR-204 transformation sequence.
                    </motion.p>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {galleryImages.map((img, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="group relative aspect-square bg-neutral-carbon/20 border border-white/5 overflow-hidden"
                        >
                            <Image
                                src={img.src}
                                alt={img.title}
                                fill
                                className="object-contain transition-transform duration-700 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-base-dark via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6">
                                <h3 className="font-headings text-accent-metal text-sm tracking-widest mb-1">{img.title}</h3>
                                <p className="text-[10px] text-white/70 font-ui leading-tight uppercase tracking-wider">
                                    {img.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
            <Footer />
        </main>
    );
}
