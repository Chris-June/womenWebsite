"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";

const principles = [
    {
        title: "Rigorous Neutrality",
        description: "We provide an outside-in perspective, unencumbered by internal politics. Our advice is direct, evidenced, and occasionally uncomfortable."
    },
    {
        title: "Dynamic Boundaries",
        description: "Leadership is as much about what you say no to as what you embrace. We help define the lines that preserve your time and authority."
    },
    {
        title: "Incremental Mastery",
        description: "Great leadership is not achieved in a single epiphany. It is the result of refined micro-habits and consistent intellectual honesty."
    },
    {
        title: "Strategic Presence",
        description: "Presence is not a performance. It is the alignment of intent, physical carriage, and conversational precision."
    }
];

export function Method() {
    const targetRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: targetRef,
        offset: ["start start", "end end"]
    });

    return (
        <section ref={targetRef} className="relative h-[400vh]">
            <div className="sticky top-0 h-screen flex items-center px-[10%] overflow-hidden">
                <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-[0.4fr_1fr] gap-20">
                    <div>
                        <span className="text-[10px] uppercase tracking-[0.4em] text-foreground/40 mb-8 block">
                            Method
                        </span>
                        <h2 className="text-5xl font-heading mb-12">The Principles <br /><span className="italic">of Progress</span></h2>

                        <div className="h-1 w-full bg-foreground/5 relative overflow-hidden">
                            <motion.div
                                style={{ scaleX: scrollYProgress }}
                                className="absolute top-0 left-0 w-full h-full bg-accent origin-left"
                            />
                        </div>
                    </div>

                    <div className="relative h-[400px]">
                        {principles.map((p, i) => (
                            <Principle
                                key={i}
                                {...p}
                                index={i}
                                progress={scrollYProgress}
                                total={principles.length}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

function Principle({ title, description, index, progress, total }: any) {
    const start = index / total;
    const end = (index + 1) / total;

    const opacity = useTransform(progress, [start, start + 0.1, end - 0.1, end], [0, 1, 1, 0]);
    const y = useTransform(progress, [start, start + 0.1, end - 0.1, end], [40, 0, 0, -40]);

    return (
        <motion.div
            style={{ opacity, y, position: 'absolute', top: 0, left: 0 }}
            className="w-full"
        >
            <span className="text-accent font-heading text-6xl mb-6 block opacity-20">0{index + 1}</span>
            <h3 className="text-4xl font-heading mb-6">{title}</h3>
            <p className="text-xl text-foreground/60 leading-relaxed max-w-xl">
                {description}
            </p>

            <button className="mt-12 text-[10px] uppercase tracking-[0.3em] font-bold border border-foreground/10 px-8 py-3 hover:bg-foreground hover:text-background transition-colors">
                Learn More
            </button>
        </motion.div>
    );
}
