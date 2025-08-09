import Link from 'next/link';
import React from 'react';

import { PAGES } from '@/configs/pages';
import { Button } from '@/components/ui/button';

const links = [
  {
    title: 'Home',
    href: PAGES.HOME,
  },
  {
    title: 'Menu',
    href: '#menu',
  },
  {
    title: 'About',
    href: '#about',
  },
  {
    title: 'Contact',
    href: '#contact',
  },
];

export default function Header() {
  return (
    <div className='w-screen bg-background sticky top-0 z-50 shadow-sm shadow-primary-foreground'>
      <header className='flex items-center justify-between py-4 max-w-4xl mx-auto px-6'>
        <Link
          href={PAGES.HOME}
          className='text-primary-color font-bold text-2xl'
        >
          ST Fast
        </Link>

        <nav>
          <ul className='flex items-center gap-4'>
            {links.map((link) => (
              <li key={link.href}>
                <Button asChild variant={'link'}>
                  <Link href={link.href}>{link.title}</Link>
                </Button>
              </li>
            ))}

            <li>
              <Button
                asChild
                className='bg-primary-color hover:bg-primary-color/90 text-gray-100 rounded-full'
                size='lg'
              >
                <Link href={PAGES.LOGIN}>Login</Link>
              </Button>
            </li>
          </ul>
        </nav>
      </header>
    </div>
  );
}
