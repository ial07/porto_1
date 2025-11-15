'use client';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { cn } from '@/lib/utils';
import React from 'react';

type PhasesAccordionItemElement = React.ReactElement<PhasesAccordionItemProps>;

type PhasesAccordionProps = {
  children: PhasesAccordionItemElement | PhasesAccordionItemElement[];
};

const PhaseAccordion: React.FC<PhasesAccordionProps> = ({ children }) => {
  return (
    <Accordion type='single' collapsible>
      <div className='grid grid-cols-[2.5rem_auto] gap-x-4 md:grid-cols-[3rem_auto] md:gap-x-6'>
        {React.Children.map(children, (child, idx) =>
          React.cloneElement(child, { index: idx + 1 })
        )}
      </div>
    </Accordion>
  );
};

export default PhaseAccordion;

// type for item phase props
type PhasesAccordionItemProps = {
  index?: number;
  title: string;
  description: string;
};

export const PhasesAccordionItem: React.FC<PhasesAccordionItemProps> = ({
  index,
  title,
  description,
}) => {
  return (
    <>
      <div
        className={cn(
          'group relative mb-4 last:mb-0 md:mb-8 [&:nth-last-child(2)]:mb-0',
          '[&:nth-last-child(2)>.line-decoration]:h-1/2'
        )}
      >
        <div className='line-decoration absolute left-1/2 h-[calc(100%+1rem)] w-0.25 -translate-x-1/2 bg-neutral-800 group-first:top-1/2 md:h-[calc(100%+2rem)]' />

        <span className='flex-center bg-primary-300 text-neutral-25 md:text-md-semibold text-sm-semibold absolute inset-x-0 top-1/2 aspect-square -translate-y-1/2 rounded-full'>
          {index}
        </span>
      </div>

      <AccordionItem value={`item-${index}`}>
        <AccordionTrigger>{title}</AccordionTrigger>
        <AccordionContent className='text-start'>
          {description}
        </AccordionContent>
      </AccordionItem>
    </>
  );
};
