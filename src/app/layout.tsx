import type { Metadata } from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';
import './globals.css';
import AnimatedBackground from '@/components/AnimatedBackground';
import { CursorTrail } from '@/components/CursorTrail';
import { ClientLayout } from '@/components/ClientLayout';
import { Analytics } from '@vercel/analytics/next';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const spaceGrotesk = Space_Grotesk({ subsets: ['latin'], variable: '--font-space-grotesk' });

export const metadata: Metadata = {
  title: 'Vrishank Mahajan | Digital Strategy Consultant & Enterprise Architect',
  description: 'Portfolio of Vrishank Mahajan — Digital Strategy Consultant at Deloitte. Enterprise Architecture, IT Operating Model Design, CIO Advisory.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable} scroll-smooth`}>
      <body className="bg-[#0a0a0f] text-slate-100 antialiased">
        <AnimatedBackground />
        <CursorTrail />
        <ClientLayout>
          {children}
        </ClientLayout>
        <Analytics />
      </body>
    </html>
  );
}
