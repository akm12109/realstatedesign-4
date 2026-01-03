import type { Metadata } from 'next';
import { Cormorant_Garamond, Mulish } from 'next/font/google';
import './globals.css';
import { cn } from '@/lib/utils';
import { Toaster } from '@/components/ui/toaster';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '700', '400', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
});

const mulish = Mulish({
  subsets: ['latin'],
  weight: ['300', '400', '700'],
  variable: '--font-mulish',
});

export const metadata: Metadata = {
  title: 'VANA ESTATE | Return to Your Roots',
  description:
    'Experience a lifestyle of peace and health at Vana Estate, a premium villa community nestled in nature.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={cn(
          'bg-cream font-body text-forest',
          cormorant.variable,
          mulish.variable
        )}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
