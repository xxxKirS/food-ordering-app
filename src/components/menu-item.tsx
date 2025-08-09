import React from 'react';
import { Card, CardDescription, CardFooter, CardTitle } from './ui/card';
import Image from 'next/image';
import { Button } from './ui/button';

export default function MenuItem() {
  return (
    <Card className='flex flex-col px-4 py-6 items-center border-none hover:bg-card/80 hover:shadow-md hover:shadow-card/25'>
      <div className='h-44 w-44 relative'>
        <Image src='/pizza.png' alt='pizza' layout='fill' objectFit='contain' />
      </div>
      <CardTitle className=''>Pepperoni Pizza</CardTitle>
      <CardDescription>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Eos fugiat
        sapiente vitae.
      </CardDescription>
      <CardFooter>
        <Button className='bg-primary-color hover:bg-primary-color/90 rounded-full text-gray-100'>
          Add to cart $12
        </Button>
      </CardFooter>
    </Card>
  );
}
