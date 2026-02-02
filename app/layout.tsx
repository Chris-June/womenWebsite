import type { Metadata } from "next";
import { Inter, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import { MainNav } from "@/components/MainNav";
import { CanvasScene } from "@/components/canvas/CanvasScene";
import { SmoothScroll } from "@/components/SmoothScroll";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Elysian | Leadership, Coaching & Advisory",
  description: "Executive coaching and advisory practices for women in leadership. Authority, clarity, and earned confidence.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${cormorant.variable} antialiased`}>
        <SmoothScroll>
          <CanvasScene />
          <div className="relative z-10">
            <MainNav />
            {children}
          </div>
        </SmoothScroll>
      </body>
    </html>
  );
}
