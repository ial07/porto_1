'use client';

import { cn } from '@/lib/utils';
import React, { ComponentPropsWithRef, ReactNode } from 'react';

interface MarqueeProps extends ComponentPropsWithRef<'div'> {
  className?: string;
  reverse?: boolean;
  pauseOnHover?: boolean;
  children: ReactNode;
  vertical?: boolean;
  repeat?: number;
}

export const Marquee: React.FC<MarqueeProps> = ({
  className,
  reverse = false,
  pauseOnHover = true,
  vertical = false,
  children,
  repeat = 4,
  ...props
}) => {
  return (
    <div
      className={cn(
        'group flex [gap:var(--gap)] overflow-hidden p-2 [--duration:40s] [--gap:3rem]',
        className
      )}
    >
      {Array(repeat)
        .fill(null)
        .map((_, i) => (
          <div
            key={i}
            className={cn('flex shrink-0 justify-around [gap:var(--gap)]', {
              'animate-marquee flex-row': !vertical,
              'animate-marquee-vertical': vertical,
              'group-hover:paused': pauseOnHover,
              'direction-[reverse]': reverse,
            })}
          >
            {children}
          </div>
        ))}
    </div>
  );
};
