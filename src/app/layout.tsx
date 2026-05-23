import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Illusion Lab — Interactive Optical Illusion Gallery',
  description:
    'Explore 11 classic optical illusions with interactive parameter controls, perceptual science explanations, and a perception quiz.',
  keywords: ['optical illusions', 'perceptual science', 'visual psychology', 'neuroscience'],
  openGraph: {
    title: 'Illusion Lab',
    description: 'Interactive optical illusion gallery with science explanations and quiz mode',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
