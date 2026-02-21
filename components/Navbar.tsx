"use client";

import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useState } from "react";

const navLinks = [
    { href: "/gallery", label: "Gallery" },
    { href: "/specs", label: "Specs" },
    { href: "/about", label: "About" },
];

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const { scrollY } = useScroll();

    const backgroundColor = useTransform(
        scrollY,
        [0, 100],
        ["rgba(11, 11, 11, 0)", "rgba(11, 11, 11, 0.8)"]
    );
    const borderBottom = useTransform(
        scrollY,
        [0, 100],
        ["1px solid rgba(255, 255, 255, 0)", "1px solid rgba(255, 255, 255, 0.05)"]
    );

    return (
        <>
            <motion.nav
                style={{ backgroundColor, borderBottom }}
                className="fixed top-0 left-0 right-0 z-[60] px-6 py-4 flex justify-between items-center backdrop-blur-md transition-all duration-300"
            >
                <Link href="/" className="group flex items-center space-x-3 relative z-10">
                    <div className="w-8 h-8 bg-accent-metal rounded-sm flex items-center justify-center transform group-hover:rotate-45 transition-transform duration-500">
                        <span className="text-white font-headings text-xs font-bold -rotate-45 group-hover:rotate-0 transition-transform duration-500">TR</span>
                    </div>
                    <span className="font-headings text-sm tracking-widest text-white/90 group-hover:text-white transition-colors">
                        TRANSFORMER<span className="text-accent-metal">_SEQUENCE</span>
                    </span>
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center space-x-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className="text-[10px] font-headings tracking-[0.2em] text-white/50 hover:text-white transition-colors uppercase"
                        >
                            {link.label}
                        </Link>
                    ))}
                    <Link
                        href="/contact"
                        className="px-4 py-2 border border-white/10 text-[10px] font-headings tracking-[0.2em] text-white hover:bg-white hover:text-base-dark transition-all duration-300 uppercase"
                    >
                        Contact
                    </Link>
                </div>

                {/* Mobile Toggle */}
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="md:hidden relative z-10 w-8 h-8 flex flex-col justify-center items-center space-y-1.5 focus:outline-none"
                    aria-label="Toggle Menu"
                >
                    <motion.span
                        animate={isOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
                        className="w-6 h-[1px] bg-white block"
                    />
                    <motion.span
                        animate={isOpen ? { opacity: 0 } : { opacity: 1 }}
                        className="w-6 h-[1px] bg-white block"
                    />
                    <motion.span
                        animate={isOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
                        className="w-6 h-[1px] bg-white block"
                    />
                </button>
            </motion.nav>

            {/* Mobile Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, x: "100%" }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: "100%" }}
                        transition={{ type: "spring", damping: 25, stiffness: 200 }}
                        className="fixed inset-0 z-[55] bg-base-dark flex flex-col justify-center items-center space-y-12 p-8 md:hidden"
                    >
                        <div className="flex flex-col items-center space-y-8">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    onClick={() => setIsOpen(false)}
                                    className="text-2xl font-headings tracking-[0.3em] text-white/50 hover:text-accent-metal transition-colors uppercase"
                                >
                                    {link.label}
                                </Link>
                            ))}
                        </div>
                        <Link
                            href="/contact"
                            onClick={() => setIsOpen(false)}
                            className="px-8 py-4 border border-accent-metal text-sm font-headings tracking-[0.3em] text-accent-metal hover:bg-accent-metal hover:text-white transition-all duration-300 uppercase"
                        >
                            Contact Now
                        </Link>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
