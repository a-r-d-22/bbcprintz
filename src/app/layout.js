import './globals.css';
import { Inter, Outfit } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });
const outfit = Outfit({ subsets: ['latin'] });

export const metadata = {
  title: 'B.B.C PRINTZ - Premium Printing Services in Fiapre, Ghana',
  description: 'Professional printing services in Fiapre, Ghana. Business cards, flyers, banners, T-shirts, and more. Quality at affordable prices.',
  viewport: 'width=device-width, initial-scale=1',
  icons: {
    icon: '/favicon.png',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" style={{ fontFamily: outfit.style.fontFamily }}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body style={{ fontFamily: inter.style.fontFamily }}>
        {children}
      </body>
    </html>
  );
}
