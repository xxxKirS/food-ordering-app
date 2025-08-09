import React from 'react';
import SectionHeader from './section-header';

export default function AboutSection() {
  return (
    <section className='flex flex-col gap-8' id='about'>
      <SectionHeader subHeader='Our story' mainHeader='About us' />
      <p className='text-center'>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Atque non enim
        tenetur commodi veniam velit assumenda eveniet, qui aliquam distinctio
        earum quo vero facere laboriosam cum. Dignissimos totam eaque cum
        expedita fuga reprehenderit adipisci doloremque quis ut qui!
      </p>
      <p className='text-center'>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Praesentium,
        quod dolorum. Vero eum obcaecati ducimus in eius odio similique
        inventore atque, quas id nulla magnam ullam suscipit molestiae iste
        dicta sapiente tempora?
      </p>
    </section>
  );
}
