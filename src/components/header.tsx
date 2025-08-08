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
    href: PAGES.MENU,
  },
  {
    title: 'About',
    href: PAGES.ABOUT,
  },
  {
    title: 'Contact',
    href: PAGES.CONTACT,
  },
];

export default function Header() {
  return (
    <div className='w-screen bg-background sticky top-0 z-50 shadow-md'>
      <header className='w-full flex items-center justify-between py-2 max-w-4xl mx-auto px-4'>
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
