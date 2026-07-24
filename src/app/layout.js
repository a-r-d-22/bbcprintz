import './globals.css';

export const metadata = {
  title: 'B.B.C PRINTZ - Premium Printing Services',
  description: 'Premium printing services in Fiapre, Ghana. Business cards, flyers, banners, and more.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
