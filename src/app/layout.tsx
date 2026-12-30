import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { ParticleBackground } from "@/components/interactive/ParticleBackground";
import { CursorSpotlight } from "@/components/interactive/CursorSpotlight";
import { CustomCursor } from "@/components/interactive/CustomCursor";
import { CommandPalette } from "@/components/interactive/CommandPalette";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-sans-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Syam Prasad — Software Engineer & Developer",
  description:
    "Personal portfolio of Syam Prasad — Software Engineer, Full Stack Developer, and AI Enthusiast. Turning ideas into working products.",
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    shortcut: ["/icon.svg"],
    apple: [{ url: "/icon.svg", type: "image/svg+xml" }],
  },
  keywords: [
    "Syam Prasad",
    "Software Engineer",
    "Full Stack Developer",
    "AI Enthusiast",
    "Machine Learning",
    "Portfolio",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${jetbrainsMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-bg-primary text-text-primary">
        <ThemeProvider>
          <SmoothScrollProvider>
            <ScrollProgress />
            <CursorSpotlight />
            <ParticleBackground />
            <CustomCursor />
            <CommandPalette />
            <div className="relative z-10 flex min-h-full flex-1 flex-col">{children}</div>
          </SmoothScrollProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
