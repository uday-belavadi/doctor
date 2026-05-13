import type { Metadata } from 'next';
import './globals.css';
import { ThemeProvider } from '@/context/ThemeContext';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Toaster } from 'react-hot-toast';

export const metadata: Metadata = {
  title: { default: 'Health Care - Dr. Prakash, General Physician', template: '%s | Health Care' },
  description: 'Book appointments with Dr. Prakash, an experienced General Physician with 15+ years of practice.',
  keywords: ['doctor', 'health care', 'general physician', 'appointment booking', 'diabetes care', 'Karnataka clinic'],
  openGraph: {
    title: 'Health Care',
    description: 'Quality healthcare with compassion – Book your appointment today.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Poppins:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body>
        <ThemeProvider>
          <Navbar />
          <main style={{ minHeight: 'calc(100vh - 120px)' }}>{children}</main>
          <Footer />
          <Toaster position="top-right" toastOptions={{ duration: 4000, style: { fontFamily: 'Inter, sans-serif', borderRadius: 10 } }} />
        </ThemeProvider>
      </body>
    </html>
  );
}
