import React from 'react';

type Props = {
  subHeader?: string;
  mainHeader: string;
};

export default function SectionHeader({ subHeader, mainHeader }: Props) {
  return (
    <div className='text-center'>
      {subHeader && (
        <h3 className='uppercase text-muted-foreground font-semibold leading-4'>
          {subHeader}
        </h3>
      )}
      <h2 className='text-3xl font-bold text-primary-color italic'>
        {mainHeader}
      </h2>
    </div>
  );
}
