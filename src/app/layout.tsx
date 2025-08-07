import type { Metadata } from 'next';
import { Roboto } from 'next/font/google';
import './globals.css';

const geistSans = Roboto({
  variable: '--font-roboto',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Food Ordering App',
  description: 'Developed by @xxxKirS',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='en'>
      <body className={`${geistSans.variable} antialiased`}>
        <main className='min-h-screen max-w-4xl mx-auto '>{children}</main>
      </body>
    </html>
  );
}
