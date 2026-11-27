import React from 'react';
import { AFFILIATION_LOGOS } from '../data/siteData';

export const ClientMarquee: React.FC = () => {
  return (
    <section className="w-full pt-6 xl:pt-12">
      <div className="w-full px-4 md:px-7">
        <div className="grid grid-cols-1 md:grid-cols-20 w-full gap-y-2 items-center">
          <div className="md:col-span-5 lg:col-span-4 flex items-center">
            <div className="text-grey-900 text-sm lg:text-base font-primary font-medium tracking-tight">
              Afiliasi &amp; Pendampingan Riset ...
            </div>
          </div>

          <div className="relative w-full md:col-span-15 lg:col-span-16 overflow-hidden marquee-edge-mask">
            <div className="animate-marquee-slow items-center">
              {[0, 1].map((dup) => (
                <div key={dup} className="flex items-center shrink-0">
                  {[0, 1, 2].map((rep) =>
                    AFFILIATION_LOGOS.map((logo) => (
                      <div
                        key={`${dup}-${rep}-${logo.name}`}
                        className="flex items-center justify-center py-4 px-10 lg:px-14 shrink-0"
                      >
                        <img
                          src={logo.src}
                          alt={logo.alt}
                          loading="lazy"
                          className="h-9 md:h-11 lg:h-12 w-auto object-contain select-none"
                        />
                      </div>
                    ))
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
