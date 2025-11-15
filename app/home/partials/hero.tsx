'use client';

import FeatureCard from '@/components/feature-card';
import SkewMotion from '@/components/skew-motion';
import { Button } from '@/components/ui/button';
import { Icon } from '@iconify/react';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section
      id='hero'
      className='custom-container flex flex-wrap items-center gap-7 overflow-hidden pt-28 md:pt-36.75'
    >
      {/* Left */}
      <div className='flex-[5.1] basis-80'>
        <h1 className='display-lg-bold md:display-2xl-bold text-neutral-25'>
          Your Trusted IT{' '}
          <span className='text-primary-300'>Partner for Digital</span> Success
        </h1>
        <p className='text-sm-regular md:text-md-regular mt-3 text-neutral-400'>
          We craft custom IT solutions that align with your goals, ensuring
          efficiency, security, and innovation
        </p>
        <Button asChild className='mt-6 w-full md:mt-12 md:w-fit'>
          <Link href='#contact'>Get Started</Link>
        </Button>
      </div>

      {/* Right */}
      <div
        className='relative flex-[4.9] basis-80'
        style={{ height: 'clamp(21.19rem, 52.73vw, 39.81rem)' }}
      >
        <SkewMotion asChild>
          <Image
            src='/images/hero.png'
            alt='hero-img'
            fill
            className='absolute bottom-0 object-contain'
          />
        </SkewMotion>
        <FeatureCard
          icon={<Icon icon='mingcute:flash-fill' />}
          title='Elite Solutions'
          description='Cutting-edge tech, flawless execution'
          className='absolute top-[10%] right-1/2 -translate-x-[6.25%]'
        />
        <FeatureCard
          icon={<Icon icon='bi:bar-chart-fill' />}
          title='Real Impact'
          description='We turn ideas into measurable success'
          className='absolute top-[49%] right-1/2 -translate-x-[47%]'
        />
        <FeatureCard
          icon={<Icon icon='ri:brain-fill' />}
          title='Smart Tech'
          description='Innovation that drives real growth.'
          className='absolute top-[43%] left-1/2 translate-x-[37.5%]'
        />
        <div className='from-base-background absolute inset-x-0 bottom-0 h-[40%] bg-linear-to-t to-transparent' />
      </div>
    </section>
  );
};

export default Hero;
