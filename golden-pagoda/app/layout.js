import './globals.css';
import Header from '@/components/header';
import Footer from '@/components/footer';
import { BookingProvider } from '@/components/booking';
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
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Jost:wght@300;400;500&display=swap"
          rel="stylesheet"
        />
        <link rel="preconnect" href="https://images.unsplash.com" />
      </head>
      <body className="has-hero">
        <BookingProvider>
          <Header />
          {children}
          <Footer />
        </BookingProvider>
      </body>
    </html>
  );
}
