'use client';

import { ChevronDownIcon } from '@heroicons/react/24/outline';
import GradientDivider from '../components/GradientDivider';
import Image from 'next/image';

export default function Hero() {
  return (
    <div className="h-screen bg-gray-900">
      <div className="h-full relative isolate overflow-hidden grid place-items-center">
        <video
          autoPlay
          muted
          loop
          playsInline
          poster="/background.jpg"
          className="absolute inset-0 w-full h-full object-cover -z-10"
          preload="auto"
        >
          <source
            src="/videos/drone_footage_optimized.mp4#t=0.1"
            type="video/mp4"
          />
          <Image
            src="/background.jpg"
            layout="fill"
            alt="Dillo Day Hero Image"
          />
        </video>
        <h1 className="w-[min(88vw,84svh,600px)]">
          <Image
            src="/img/dillo-day-hero.svg"
            alt="Dillo Day"
            width={600}
            height={240}
            className="w-full h-auto"
            priority
          />
        </h1>
        <button
          className="absolute bottom-16 left-1/2 -translate-x-1/2 text-center opacity-50 transition-all duration-300 hover:translate-y-2 hover:opacity-100"
          onClick={() => {
            document
              .querySelector('#about')
              ?.scrollIntoView({ behavior: 'smooth' });
          }}
        >
          <ChevronDownIcon className="h-8 w-8 text-white stroke-[3px]" />
        </button>
        <GradientDivider bottom height={64} />
      </div>
    </div>
  );
}
