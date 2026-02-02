"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

const navLinks = [
    { name: "About", href: "#about" },
    { name: "Work With Me", href: "#work" },
    { name: "Perspective", href: "#perspective" },
    { name: "Clients", href: "#clients" },
    { name: "Contact", href: "#contact" },
];

export function MainNav() {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className={cn(
                "fixed top-0 left-0 w-full z-50 transition-all duration-700",
                scrolled ? "py-4 glass" : "py-8 bg-transparent"
            )}
        >
            <div className="max-w-7xl mx-auto px-8 md:px-16 flex items-center justify-between">
                <div className="flex items-center gap-12">
                    <a href="#" className="font-heading text-2xl tracking-tighter hover:opacity-70 transition-opacity">
                        ELYSIAN
                    </a>
                    <div className="hidden md:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                className="text-xs uppercase tracking-[0.2em] font-medium text-foreground/60 hover:text-foreground transition-colors"
                            >
                                {link.name}
                            </a>
                        ))}
                    </div>
                </div>

                <button className="hidden sm:block px-8 py-3 border border-foreground/10 hover:border-foreground/40 text-[10px] uppercase tracking-[0.3em] font-semibold transition-all hover:bg-foreground hover:text-background active:scale-95">
                    Book a Conversation
                </button>
            </div>
        </motion.nav>
    );
}
