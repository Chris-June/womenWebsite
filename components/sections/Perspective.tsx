"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const articles = [
    {
        title: "The Architecture of Silence",
        topic: "Executive Presence",
        time: "8 min read",
        featured: true
    },
    {
        title: "Beyond the Glass Labyrinth",
        topic: "Strategic Advisory",
        time: "12 min read",
        featured: false
    },
    {
        title: "The Physics of Influence",
        topic: "Philosophy",
        time: "10 min read",
        featured: false
    },
    {
        title: "Governing the Internal Critic",
        topic: "Coaching",
        time: "6 min read",
        featured: false
    }
];

export function Perspective() {
    return (
        <section className="section-container bg-muted/30 py-40">
            <div className="max-w-5xl w-full">
                <span className="text-[10px] uppercase tracking-[0.4em] text-foreground/40 mb-16 block">
                    Thinking in Public
                </span>

                <div className="grid grid-cols-1 md:grid-cols-[1fr_0.8fr] gap-20">
                    <div className="flex flex-col gap-12">
                        {articles.map((article, i) => (
                            <ArticleRow key={i} {...article} />
                        ))}
                    </div>

                    <div className="hidden md:flex flex-col justify-between border-l border-foreground/5 pl-20 py-4">
                        <div className="max-w-xs">
                            <h3 className="text-2xl font-heading mb-6 italic">Current Focus</h3>
                            <p className="text-sm text-foreground/50 leading-relaxed">
                                Exploring the intersection of high-stakes decision making and internal clarity. Updated monthly.
                            </p>
                        </div>

                        <button className="text-[10px] uppercase tracking-[0.4em] font-bold text-accent border-b border-accent/20 w-fit pb-1 hover:border-accent transition-all">
                            Join the perspective
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}

function ArticleRow({ title, topic, time, featured }: any) {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <motion.div
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className="group cursor-pointer relative py-8 border-b border-foreground/5"
        >
            <div className="flex flex-col gap-4">
                <div className="flex items-center gap-4">
                    <span className="text-[9px] uppercase tracking-[0.2em] text-accent font-semibold">
                        {topic}
                    </span>
                    <span className="w-1 h-1 rounded-full bg-foreground/10" />
                    <span className="text-[9px] uppercase tracking-[0.2em] text-foreground/30">
                        {time}
                    </span>
                </div>

                <h3 className={cn(
                    "text-4xl md:text-5xl font-heading transition-all duration-500",
                    isHovered ? "italic translate-x-4 pr-4" : ""
                )}>
                    {title}
                </h3>
            </div>

            <motion.div
                animate={{ opacity: isHovered ? 1 : 0, x: isHovered ? 0 : -20 }}
                className="absolute right-0 top-1/2 -translate-y-1/2"
            >
                <span className="text-2xl font-thin">→</span>
            </motion.div>
        </motion.div>
    );
}

function cn(...inputs: any[]) {
    return inputs.filter(Boolean).join(" ");
}
