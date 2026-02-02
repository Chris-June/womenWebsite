import { Hero } from "@/components/sections/Hero";
import { WhoItIsFor } from "@/components/sections/WhoItIsFor";
import { Method } from "@/components/sections/Method";
import { Perspective } from "@/components/sections/Perspective";
import { ClientExperience } from "@/components/sections/ClientExperience";
import { Invitation } from "@/components/sections/Invitation";

export default function Home() {
  return (
    <main className="flex flex-col w-full">
      <Hero />
      <WhoItIsFor />
      <Method />
      <Perspective />
      <ClientExperience />
      <Invitation />

      <footer className="py-20 px-8 border-t border-foreground/5 text-center">
        <p className="text-[10px] uppercase tracking-[0.4em] text-foreground/30">
          © 2026 Elysian Advisory Practices. All Rights Reserved.
        </p>
      </footer>
    </main>
  );
}
