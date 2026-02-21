"use client";

import { motion, MotionValue, useTransform } from "framer-motion";
import { transformerData } from "@/data/transformerData";

interface Props {
    scrollYProgress: MotionValue<number>;
}

export default function TransformerExperience({ scrollYProgress }: Props) {
    return (
        <div className="absolute inset-0 z-10 pointer-events-none p-8 flex flex-col justify-between">
            {/* Top Section */}
            <div className="flex justify-between items-start">
                <div className="space-y-4">
                    {transformerData.phases.map((phase, index) => (
                        <HUDText
                            key={index}
                            progress={scrollYProgress}
                            threshold={phase.threshold}
                            className="max-w-xs"
                        >
                            <h2 className="text-accent-metal font-headings text-xs tracking-widest mb-1">
                                {phase.subtitle}
                            </h2>
                            <p className="text-white text-3xl font-headings tracking-wider uppercase">
                                {phase.title}
                            </p>
                        </HUDText>
                    ))}
                </div>

                {/* System Stats */}
                <div className="hidden md:block">
                    {transformerData.stats.map((stat, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.5 + index * 0.1 }}
                            className="mb-4 text-right"
                        >
                            <div className="text-[10px] text-white/40 font-headings tracking-widest uppercase">{stat.label}</div>
                            <div className="text-xl text-white font-headings tracking-widest">{stat.value}</div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Center - Frame Counter (Optional Visual) */}
            <div className="absolute top-1/2 right-8 -translate-y-1/2 flex flex-col items-end">
                <div className="h-48 w-[1px] bg-white/10 relative">
                    <motion.div
                        className="absolute top-0 left-0 w-full bg-accent-metal"
                        style={{ height: useTransform(scrollYProgress, [0, 1], ["0%", "100%"]) }}
                    />
                </div>
                <div className="mt-4 font-headings text-[10px] tracking-widest text-white/30 rotate-90 origin-right translate-x-3 translate-y-2 uppercase">
                    Sequence.Progress
                </div>
            </div>

            {/* Bottom Section */}
            <div className="flex justify-between items-end">
                <div className="space-y-2">
                    {transformerData.phases.map((phase, index) => (
                        <HUDText
                            key={index}
                            progress={scrollYProgress}
                            threshold={phase.threshold}
                        >
                            <div className="flex flex-col space-y-1">
                                {phase.details.map((detail, idx) => (
                                    <span key={idx} className="text-[10px] font-ui tracking-[0.3em] text-white/60">
                                        {detail}
                                    </span>
                                ))}
                            </div>
                        </HUDText>
                    ))}
                </div>

                <motion.div
                    style={{ opacity: useTransform(scrollYProgress, [0.8, 0.95], [0, 1]) }}
                    className="text-right"
                >
                    <p className="text-accent-metal font-headings text-xs tracking-widest mb-1">
                        {transformerData.footer.statement}
                    </p>
                    <p className="text-white font-ui text-[10px] tracking-[0.5em] font-semibold uppercase">
                        {transformerData.footer.signature}
                    </p>
                </motion.div>
            </div>

            {/* Scanning Line Effect */}
            <motion.div
                className="absolute inset-0 bg-gradient-to-b from-transparent via-accent-metal/5 to-transparent h-[10%] w-full"
                animate={{ top: ["-10%", "110%"] }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            />
        </div>
    );
}

function HUDText({
    children,
    progress,
    threshold,
    className = ""
}: {
    children: React.ReactNode;
    progress: MotionValue<number>;
    threshold: [number, number];
    className?: string;
}) {
    const opacity = useTransform(
        progress,
        [threshold[0], threshold[0] + 0.05, threshold[1] - 0.05, threshold[1]],
        [0, 1, 1, 0]
    );

    const y = useTransform(
        progress,
        [threshold[0], threshold[0] + 0.05, threshold[1] - 0.05, threshold[1]],
        [20, 0, 0, -20]
    );

    return (
        <motion.div style={{ opacity, y }} className={`absolute ${className}`}>
            {children}
        </motion.div>
    );
}
