"use client";

import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function ContactPage() {
    return (
        <main className="bg-base-dark min-h-screen text-white pt-24 pb-12 selection:bg-accent-metal selection:text-white">
            <Navbar />

            <div className="max-w-4xl mx-auto px-8 relative">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-16"
                >
                    <header className="space-y-4">
                        <h1 className="text-6xl md:text-8xl font-headings tracking-tighter leading-none">
                            ESTABLISH <span className="text-accent-metal">LINK</span>
                        </h1>
                        <p className="text-white/40 font-headings text-sm tracking-[0.5em] uppercase">Communication // Neural Channel</p>
                    </header>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                        {/* Contact Form */}
                        <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
                            <div className="space-y-2">
                                <label className="text-[10px] font-headings text-accent-metal tracking-widest uppercase">Identity</label>
                                <input
                                    type="text"
                                    placeholder="[ ENTER NAME ]"
                                    className="w-full bg-neutral-carbon/10 border border-white/10 p-4 font-ui text-sm tracking-widest focus:border-accent-metal outline-none transition-colors transition-all"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] font-headings text-accent-metal tracking-widest uppercase">Channel</label>
                                <input
                                    type="email"
                                    placeholder="[ ENTER EMAIL ]"
                                    className="w-full bg-neutral-carbon/10 border border-white/10 p-4 font-ui text-sm tracking-widest focus:border-accent-metal outline-none transition-colors transition-all"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] font-headings text-accent-metal tracking-widest uppercase">Message</label>
                                <textarea
                                    rows={4}
                                    placeholder="[ INITIALIZE TRANSMISSION ]"
                                    className="w-full bg-neutral-carbon/10 border border-white/10 p-4 font-ui text-sm tracking-widest focus:border-accent-metal outline-none transition-colors transition-all resize-none"
                                />
                            </div>
                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                className="w-full py-4 bg-accent-metal text-white font-headings text-xs tracking-[0.5em] uppercase hover:bg-white hover:text-base-dark transition-all duration-300"
                            >
                                Send Transmission
                            </motion.button>
                        </form>

                        {/* Technical Contact Info */}
                        <div className="space-y-12">
                            <section className="space-y-6">
                                <h2 className="text-accent-metal font-headings text-xs tracking-[0.4em] uppercase">Coordinates</h2>
                                <div className="space-y-4">
                                    <div className="border-l border-white/10 pl-4 py-2">
                                        <div className="text-[10px] text-white/40 font-headings tracking-widest uppercase mb-1">Local_Link</div>
                                        <div className="text-sm font-ui tracking-widest">HQ.NEURAL.TRANSFORM@TR-204.COM</div>
                                    </div>
                                    <div className="border-l border-white/10 pl-4 py-2">
                                        <div className="text-[10px] text-white/40 font-headings tracking-widest uppercase mb-1">Secure_Freq</div>
                                        <div className="text-sm font-ui tracking-widest">+1 (800) TRANS-SEQ</div>
                                    </div>
                                </div>
                            </section>

                            <section className="space-y-6">
                                <h2 className="text-accent-metal font-headings text-xs tracking-[0.4em] uppercase">Protocols</h2>
                                <div className="space-y-4 text-xs font-ui text-white/40 tracking-widest uppercase leading-relaxed">
                                    <p>// RESPONSE TIME: &lt; 24 CYCLES</p>
                                    <p>// ENCRYPTION: LEVEL 9 SYMMETRIC</p>
                                    <p>// STATUS: LISTENING...</p>
                                </div>
                            </section>
                        </div>
                    </div>
                </motion.div>
            </div>

            <Footer />
        </main>
    );
}
