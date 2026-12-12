import { Syne, Space_Grotesk, Playfair_Display } from 'next/font/google';
import './globals.css';
import './tour-home.css';
import Header from '@/components/header';
import Footer from '@/components/footer';
import { BookingProvider } from '@/components/booking';
import SmoothScrollProvider from '@/components/smooth-scroll';

const syne = Syne({
  subsets: ['latin'],
  variable: '--font-display',
  weight: ['500', '600', '700', '800'],
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-body',
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-editorial',
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  display: 'swap',
});

export const metadata = {
  icons: {
    icon: '/assets/img/favicon.svg',
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#7B1E2B',
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${spaceGrotesk.variable} ${playfair.variable}`}
    >
      <body className="has-hero">
        <SmoothScrollProvider>
          <BookingProvider>
            <Header />
            {children}
            <Footer />
          </BookingProvider>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
