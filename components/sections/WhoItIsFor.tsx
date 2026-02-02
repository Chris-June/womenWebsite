"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const statements = [
    "The executive navigating invisible barriers to the C-suite.",
    "The founder transitioning from builder to visionary leader.",
    "The leader who has earned her seat but seeks to refine her voice.",
    "The advisor whose influence is felt long before she speaks.",
    "The woman for whom competence is no longer the point."
];

export function WhoItIsFor() {
    const containerRef = useRef<HTMLDivElement>(null);

    return (
        <section ref={containerRef} className="section-container bg-foreground/[0.02] py-40">
            <div className="max-w-3xl">
                <span className="text-[10px] uppercase tracking-[0.4em] text-foreground/40 mb-16 block">
                    Recognition
                </span>

                <div className="flex flex-col gap-24">
                    {statements.map((text, i) => (
                        <Statement key={i} text={text} index={i} />
                    ))}
                </div>
            </div>
        </section>
    );
}

function Statement({ text, index }: { text: string; index: number }) {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "center center", "end start"]
    });

    const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.2, 1, 0.2]);
    const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.98, 1, 0.98]);

    return (
        <motion.div
            ref={ref}
            style={{ opacity, scale }}
            className="relative"
        >
            <h2 className="text-4xl md:text-5xl leading-tight font-heading">
                {text}
            </h2>
        </motion.div>
    );
}
