import type { Metadata } from 'next';
import './globals.css';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { FogAtmosphere } from '@/components/ui/FogAtmosphere';

export const metadata: Metadata = {
  title: "Entity's Codex | Dead by Daylight Killer Tier Matrix & Build Synergy Engine",
  description:
    'The ultimate dark-fantasy companion for Dead by Daylight Killer mains. Real-time synergy calculations, comprehensive Killer Matrix, and Roulette of Chaos.',
  keywords: [
    'Dead by Daylight',
    'DBD',
    'Killer Tier List',
    'Build Builder',
    'Synergy Engine',
    'Roulette of Chaos',
    'Entity Codex',
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="bg-[#0B0C10] text-zinc-100 min-h-screen flex flex-col antialiased selection:bg-[#FF4655] selection:text-white">
        <FogAtmosphere />
        <Navbar />
        <main className="flex-1 relative z-10">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
