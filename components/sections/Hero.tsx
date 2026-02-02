"use client";

import { motion } from "framer-motion";

export function Hero() {
    return (
        <section className="section-container justify-center items-start pt-32">
            <div className="max-w-4xl grid grid-cols-1 md:grid-cols-[1.2fr_0.8fr] gap-12 items-end">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1.2, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                    <span className="text-[10px] uppercase tracking-[0.4em] text-foreground/40 mb-8 block">
                        Presence. Momentum. Clarity.
                    </span>
                    <h1 className="text-6xl md:text-8xl leading-[0.95] mb-8">
                        The Authority of <br />
                        <span className="italic">Self-Possession.</span>
                    </h1>
                    <p className="text-lg md:text-xl text-foreground/60 max-w-md leading-relaxed">
                        For professional women moving from high performance to definitive influence. We do not seek permission; we establish presence.
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1.2, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    className="flex flex-col gap-8 pb-4"
                >
                    <div className="flex flex-wrap gap-2">
                        {["Strategic Advisory", "Executive Presence", "Internal Governance"].map((tag) => (
                            <span key={tag} className="px-4 py-1.5 border border-foreground/10 text-[9px] uppercase tracking-[0.2em] font-medium text-foreground/50">
                                {tag}
                            </span>
                        ))}
                    </div>

                    <div className="flex flex-col gap-4">
                        <button className="w-fit border-b border-foreground/20 pb-1 text-xs uppercase tracking-[0.2em] font-bold hover:border-foreground transition-colors">
                            The Philosophy
                        </button>
                        <button className="w-fit border-b border-foreground/20 pb-1 text-xs uppercase tracking-[0.2em] font-bold hover:border-foreground transition-colors">
                            Our Perspective
                        </button>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
