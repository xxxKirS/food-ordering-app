import Image from 'next/image';
import React from 'react';
import Link from 'next/link';
import { Button } from './ui/button';

import { PAGES } from '@/configs/pages';
import { ArrowLongRightIcon } from '@heroicons/react/16/solid';

export default function Hero() {
  return (
    <section className='grid grid-cols-[0.4fr_0.6fr]'>
      <div className='py-12'>
        <h1 className='text-4xl text-primary font-semibold leading-11'>
          Everything
          <br />
          is better
          <br />
          with a <span className='text-primary-color italic'>Pizza</span>
        </h1>
        <p className='mt-4 text-muted-foreground text-sm'>
          Pizza is the missing piece that makes every day complete, a simple yer
          delicious joy in life.
        </p>
        <div className='flex gap-4 mt-6'>
          <Button
            asChild
            className='bg-primary-color text-gray-100 hover:bg-primary-color/90 rounded-full uppercase text-sm'
          >
            <Link href={PAGES.MENU}>Order now</Link>
          </Button>

          <Button
            variant='link'
            className='flex items-center gap-2 text-muted-foreground font-semibold hover:text-primary'
          >
            <span>Learn More</span>
            <ArrowLongRightIcon title='Learn More' />
          </Button>
        </div>
      </div>
      <div className='relative min-w-10 min-h-10'>
        <Image
          src={'/pizza.png'}
          alt='Pizza'
          layout='fill'
          objectFit='contain'
        />
      </div>
    </section>
  );
}
