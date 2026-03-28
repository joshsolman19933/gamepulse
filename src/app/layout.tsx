import type { Metadata } from 'next';
import {
  Barlow_Condensed,
  Lora,
  JetBrains_Mono,
  IBM_Plex_Sans,
  DM_Sans,
  Source_Serif_4,
} from 'next/font/google';
import './globals.css';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

const barlowCondensed = Barlow_Condensed({
  subsets: ['latin'],
  weight: ['400', '600', '700', '800'],
  variable: '--font-barlow-condensed',
  display: 'swap',
});

const lora = Lora({
  subsets: ['latin'],
  variable: '--font-lora',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-ibm-plex-sans',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
});

const sourceSerif4 = Source_Serif_4({
  subsets: ['latin'],
  variable: '--font-source-serif-4',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'GamePulse – Magyar Gaming Magazin',
  description: 'Tesztek, hírek, guidok és közösség – minden, ami a gaming világából számít.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="hu"
      className={[
        barlowCondensed.variable,
        lora.variable,
        jetbrainsMono.variable,
        ibmPlexSans.variable,
        dmSans.variable,
        sourceSerif4.variable,
      ].join(' ')}
    >
      <body style={{ background: 'var(--bg)', color: 'var(--txt)', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <Navbar />
        <main style={{ flex: 1 }}>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
