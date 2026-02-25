import type { Metadata } from "next";
import { Inter, Fira_Code } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/Sidebar";
import Spotlight from "@/components/Spotlight";

const inter = Inter({
  subsets: ["latin"],
  variable: '--font-inter',
});

const firaCode = Fira_Code({
  subsets: ["latin"],
  variable: '--font-fira-code',
});

export const metadata: Metadata = {
  title: "Muthukutti Arunachalam | Observability & DevOps",
  description: "World-class portfolio bridging the gap between bulletproof infrastructure and complete system visibility.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} ${firaCode.variable} bg-navy-base text-slate-base antialiased selection:bg-devops selection:text-white relative leading-relaxed overflow-x-hidden min-h-screen`}>

        {/* Global Mouse Follower */}
        <Spotlight />

        <div className="mx-auto min-h-screen max-w-screen-xl px-6 py-12 md:px-12 md:py-20 lg:px-24 lg:py-0">
          <div className="lg:flex lg:justify-between lg:gap-4 relative z-20">

            {/* Persistent Left Sidebar */}
            <Sidebar />

            {/* Dynamic Right Content Area */}
            <main className="pt-12 lg:w-2/3 lg:py-24 relative z-20">
              {children}

            </main>

          </div>
        </div>

      </body>
    </html>
  );
}
