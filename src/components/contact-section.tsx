import React from 'react';
import SectionHeader from './section-header';

export default function ContactSection() {
  return (
    <section className='flex flex-col gap-8' id='contact'>
      <SectionHeader subHeader={`Don\'t hesitate`} mainHeader='Contact us' />
      <a
        href='tel:+1234567890'
        className='text-center text-xl font-bold hover:underline-offset-6 hover:underline'
      >
        +1 234 567 890
      </a>

      <footer className='border-t border-muted-foreground text-center p-8 text-muted-foreground'>
        &copy; 2025 All rights reserved
      </footer>
    </section>
  );
}
