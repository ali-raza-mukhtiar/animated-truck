"use client";

import Link from "next/link";

export default function Footer() {
    return (
        <footer className="py-12 border-t border-white/5 bg-base-dark text-center relative z-20">
            <div className="flex flex-col items-center space-y-6">
                <div className="font-headings text-sm tracking-[0.4em] text-white/20">
                    © 2026 // TR_TRANSFORMER_PROJECT
                </div>
                <div className="flex space-x-8">
                    {['Twitter', 'Instagram', 'Dribbble'].map((social) => (
                        <a key={social} href="#" className="text-[10px] font-headings tracking-widest text-white/40 hover:text-accent-metal transition-colors">
                            {social.toUpperCase()}
                        </a>
                    ))}
                </div>
                <div className="flex space-x-6 text-[10px] font-ui tracking-widest text-white/20 uppercase">
                    <Link href="/" className="hover:text-white transition-colors">Home</Link>
                    <Link href="/gallery" className="hover:text-white transition-colors">Gallery</Link>
                    <Link href="/specs" className="hover:text-white transition-colors">Specs</Link>
                    <Link href="/about" className="hover:text-white transition-colors">About</Link>
                    <Link href="/contact" className="hover:text-white transition-colors">Contact</Link>
                </div>
            </div>
        </footer>
    );
}
