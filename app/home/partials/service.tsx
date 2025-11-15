'use client';

import Section from '@/components/layout/section';
import { serviceData } from '@/constants/service-data';
import React, { ReactNode } from 'react';

const Service: React.FC = () => {
  return (
    <Section
      title='Innovative IT Solutions for Your Business Growth'
      subtitle='We provide tailored, high-performance technology solutions to streamline operations, enhance security, and drive success.'
    >
      <ServiceCard>
        {serviceData.map((service) => (
          <ServiceCardItem
            key={service.title}
            icon={service.icon}
            title={service.title}
            description={service.description}
          />
        ))}
      </ServiceCard>
    </Section>
  );
};

export default Service;

type ServiceCardsProps = {
  children: ReactNode;
};

const ServiceCard: React.FC<ServiceCardsProps> = ({ children }) => {
  return <div className='flex flex-wrap gap-4 md:gap-5'>{children}</div>;
};

type ServiceCardItemProp = {
  icon: ReactNode;
  title: string;
  description: string;
};

const ServiceCardItem: React.FC<ServiceCardItemProp> = ({
  title,
  description,
  icon,
}) => {
  return (
    <div className='bg-base-background flex-1 basis-80 rounded-2xl border border-neutral-900 p-5 md:p-6'>
      <div className='bg-primary-300 flex-center relative mx-auto size-12 rounded-full p-3 md:size-14 [&>*]:h-auto [&>*]:w-full'>
        {icon}
      </div>
      <div className='text-md-semibold md:text-xl-semibold text-neutral-25 mt-4 text-center md:mt-6'>
        {title}
      </div>
      <div className='text-sm-regular md:text-md-regular mt-1 text-center text-neutral-400'>
        {description}
      </div>
    </div>
  );
};
