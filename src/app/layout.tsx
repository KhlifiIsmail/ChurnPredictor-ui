import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Navigation from '@/components/Navigation';
import AnimatedBackground from '@/components/AnimatedBackground';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Churn Predictor - AI-Powered Analytics',
  description: 'Predict customer churn with machine learning',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-slate-950 text-white min-h-screen`}>
        <AnimatedBackground />
        <Navigation />
        <main className="pt-24 px-6 pb-12">
          {children}
        </main>
      </body>
    </html>
  );
}
