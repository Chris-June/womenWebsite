"use client";

import { motion } from "framer-motion";

export function Invitation() {
    return (
        <section id="contact" className="section-container py-60">
            <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 gap-32">
                <div>
                    <span className="text-[10px] uppercase tracking-[0.4em] text-foreground/40 mb-12 block">
                        Next Step
                    </span>
                    <h2 className="text-6xl font-heading mb-12">An Invitation to <br /><span className="italic">Begin.</span></h2>
                    <p className="text-lg text-foreground/60 leading-relaxed max-w-sm mb-12">
                        We work with a limited number of clients per year. Our engagements are tailored, rigorous, and require absolute focus.
                    </p>
                    <p className="text-lg text-foreground/60 leading-relaxed max-w-sm">
                        If you are ready to refine your authority, we are ready to facilitate the work.
                    </p>
                </div>

                <div className="bg-foreground/[0.02] p-12 border border-foreground/5">
                    <form className="flex flex-col gap-8">
                        <div className="flex flex-col gap-2">
                            <label className="text-[9px] uppercase tracking-[0.3em] font-bold text-foreground/40">Full Name</label>
                            <input type="text" className="bg-transparent border-b border-foreground/10 py-2 focus:border-foreground outline-none transition-colors" />
                        </div>

                        <div className="flex flex-col gap-2">
                            <label className="text-[9px] uppercase tracking-[0.3em] font-bold text-foreground/40">Role & Industry</label>
                            <input type="text" className="bg-transparent border-b border-foreground/10 py-2 focus:border-foreground outline-none transition-colors" />
                        </div>

                        <div className="flex flex-col gap-2">
                            <label className="text-[9px] uppercase tracking-[0.3em] font-bold text-foreground/40">Inquiry focus</label>
                            <textarea rows={4} className="bg-transparent border-b border-foreground/10 py-2 focus:border-foreground outline-none transition-colors resize-none" />
                        </div>

                        <button className="bg-foreground text-background py-5 text-xs uppercase tracking-[0.4em] font-bold hover:bg-accent transition-colors mt-8">
                            Send Inquiry
                        </button>

                        <p className="text-[9px] text-foreground/30 text-center uppercase tracking-[0.2em] mt-4 leading-relaxed">
                            We respond to qualified inquiries within <br /> two business days.
                        </p>
                    </form>
                </div>
            </div>
        </section>
    );
}
