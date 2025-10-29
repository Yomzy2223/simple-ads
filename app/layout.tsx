import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/app/_providers/theme-provider';
import { AuthProvider } from '@/app/_providers/auth-provider';

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'CreatorConnect - Connect Brands with Content Creators',
  description: 'The ultimate platform for influencer marketing campaigns. Connect brands with talented content creators across Instagram, TikTok, YouTube, and more.',
  keywords: ['influencer marketing', 'content creators', 'brand campaigns', 'social media', 'collaborations'],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>
        <ThemeProvider>
          <AuthProvider>{children}</AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
