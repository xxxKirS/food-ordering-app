import React from 'react';
import MenuItem from './menu-item';
import SectionHeader from './section-header';

export default function HomeMenu() {
  return (
    <section className='flex flex-col gap-8' id='menu'>
      <SectionHeader subHeader='Check out' mainHeader='Menu' />

      <div className='grid grid-cols-3 gap-6'>
        <MenuItem />
        <MenuItem />
        <MenuItem />
        <MenuItem />
        <MenuItem />
        <MenuItem />
      </div>
    </section>
  );
}
