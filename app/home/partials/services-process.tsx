'use client';

import Section from '@/components/layout/section';
import PhaseAccordion, {
  PhasesAccordionItem,
} from '@/components/ui/phases-accordion';
import { servicesProcessData } from '@/constants/service-process-data';
import React from 'react';

const ServiceProcess: React.FC = () => {
  return (
    <Section
      title='How We Work'
      subtitle='A structured process to bring your ideas to life—seamless, efficient, and tailored to your needs'
    >
      <PhaseAccordion>
        {servicesProcessData.map((item, idx) => (
          <PhasesAccordionItem key={idx} {...item} />
        ))}
      </PhaseAccordion>
    </Section>
  );
};

export default ServiceProcess;
