import type { Metadata } from 'next';
import Header from '@/components/header';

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
    <>
      <Header />
      <div className='flex flex-col mt-8 max-w-4xl mx-auto px-4'>
        {children}
      </div>
    </>
  );
}
