"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

const testimonials = [
    {
        text: "Her approach is surgical. She identifies the invisible constraints in your leadership that you've been compensating for but never addressing.",
        role: "Global Head of Strategy",
        industry: "FinTech"
    },
    {
        text: "Working with her changed my definition of presence. It's no longer about projection; it's about the clarity that comes from intentional silence.",
        role: "Chief Executive Officer",
        industry: "Consumer Goods"
    },
    {
        text: "She understands the specific gravity of being a woman in a room of traditional power. Her advice is practical, rigorous, and deeply grounded.",
        role: "Partner",
        industry: "Venture Capital"
    }
];

export function ClientExperience() {
    const [index, setIndex] = useState(0);

    const next = () => setIndex((i) => (i + 1) % testimonials.length);
    const prev = () => setIndex((i) => (i - 1 + testimonials.length) % testimonials.length);

    return (
        <section className="section-container py-40 bg-foreground/[0.01]">
            <div className="max-w-4xl mx-auto w-full text-center">
                <span className="text-[10px] uppercase tracking-[0.4em] text-foreground/40 mb-20 block">
                    Client Experience
                </span>

                <div className="relative h-[250px] flex items-center justify-center">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                            className="flex flex-col items-center"
                        >
                            <h3 className="text-3xl md:text-5xl font-heading leading-tight mb-12 italic">
                                "{testimonials[index].text}"
                            </h3>

                            <div className="flex flex-col gap-1">
                                <span className="text-xs uppercase tracking-[0.2em] font-bold">
                                    {testimonials[index].role}
                                </span>
                                <span className="text-[10px] uppercase tracking-[0.3em] text-foreground/30">
                                    {testimonials[index].industry}
                                </span>
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>

                <div className="flex justify-center gap-12 mt-20">
                    <button onClick={prev} className="group p-4 flex items-center gap-4 text-foreground/40 hover:text-foreground transition-colors">
                        <span className="text-xs uppercase tracking-[0.3em] font-bold group-hover:-translate-x-2 transition-transform">Prev</span>
                    </button>
                    <div className="w-px h-12 bg-foreground/10" />
                    <button onClick={next} className="group p-4 flex items-center gap-4 text-foreground/40 hover:text-foreground transition-colors">
                        <span className="text-xs uppercase tracking-[0.3em] font-bold group-hover:translate-x-2 transition-transform">Next</span>
                    </button>
                </div>
            </div>
        </section>
    );
}
