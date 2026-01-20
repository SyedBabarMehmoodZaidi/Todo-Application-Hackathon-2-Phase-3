import './globals.css';
import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import { ThemeProviderWrapper } from './ThemeProviderWrapper';
import FloatingChatbot from '@/components/FloatingChatbot/FloatingChatbot';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Todo App - Professional Todo Management',
  description: 'A professional Todo application with AI-powered features to boost your productivity',
  keywords: ['todo', 'productivity', 'task management', 'ai', 'professional'],
  authors: [{ name: 'Todo App Team' }],
  creator: 'Todo App Team',
  publisher: 'Todo App',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  icons: {
    icon: '/favicon.ico',
  },
  openGraph: {
    title: 'Todo App - Professional Todo Management',
    description: 'A professional Todo application with AI-powered features to boost your productivity',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Todo App - Professional Todo Management',
    description: 'A professional Todo application with AI-powered features to boost your productivity',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} bg-background text-foreground`}>
        <ThemeProviderWrapper>
          {children}
          <FloatingChatbot />
        </ThemeProviderWrapper>
      </body>
    </html>
  );
}