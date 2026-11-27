import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { FOCUS_PILLARS, LAB_IMAGES } from '../data/siteData';
import { MorphButton } from './MorphButton';

export const ServicesSection: React.FC = () => {
  return (
    <section className="w-full pb-12 xl:pb-24">
      <div className="w-full px-4 md:px-7">
        <div className="grid grid-cols-12 overflow-hidden lg:pt-5 gap-y-4 md:gap-y-7 gap-x-3 md:gap-x-5">
          {/* Header Row */}
          <div className="col-span-12">
            <div className="grid grid-cols-12 md:border-b md:border-grey-200 md:pb-5 gap-y-4 items-end">
              <div className="col-span-12 md:col-span-9 flex items-end">
                <h2 className="text-grey-900 text-5xl sm:text-6xl md:text-7xl 2xl:text-8xl font-primary font-medium tracking-tight leading-[0.94] flex flex-wrap items-center gap-x-3 md:gap-x-4">
                  <span>Tiga Pilar</span>
                  <span className="inline-block relative overflow-hidden rounded-xl md:rounded-2xl w-14 h-14 md:w-20 md:h-20 2xl:w-24 2xl:h-24 bg-black/10 shrink-0">
                    <img
                      src={LAB_IMAGES.quantum}
                      alt="Tiga pilar riset dan rekayasa COMICS LAB"
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </span>
                  <span>Riset &amp; Rekayasa</span>
                </h2>
              </div>

              <div className="hidden md:flex md:col-span-3 items-center justify-end">
                <MorphButton label="Lihat Semua Pilar" to="/research" variant="white" />
              </div>
            </div>
          </div>

          {/* 3 Full-Width Interactive Pillar Rows with Photo-Backed Hover Pill */}
          <div className="col-span-12 flex flex-col">
            {FOCUS_PILLARS.map((pillar) => (
              <div key={pillar.slug} className="group relative -my-px">
                {/* Bottom Divider */}
                <div className="absolute w-full bottom-0 left-0 z-0 px-2 lg:px-8 transition-opacity duration-300 group-hover:opacity-0">
                  <div className="w-full h-px bg-grey-200" />
                </div>

                <Link
                  to={`/research/${pillar.slug}`}
                  className="block relative z-10 overflow-hidden rounded-3xl lg:rounded-full"
                >
                  {/* Foreground Text + Thumbnail + Sliding Arrow + Technical Tags */}
                  <div className="relative z-20 py-5 lg:py-7 px-4 lg:px-10 flex flex-col xl:flex-row xl:items-center xl:justify-between gap-4 text-grey-900 transition-colors duration-500 ease-rise group-hover:text-white">
                    <div className="flex items-center gap-4 min-w-0">
                      <div className="relative w-12 h-12 md:w-14 md:h-14 rounded-xl overflow-hidden shrink-0 transition-all duration-500 ease-rise lg:group-hover:w-0 lg:group-hover:opacity-0">
                        <img
                          src={pillar.thumb}
                          alt={pillar.imageAlt}
                          loading="lazy"
                          className="w-full h-full object-cover"
                        />
                      </div>

                      <div className="relative flex items-center min-w-0 lg:pr-14">
                        {/* Diagonal Arrow Sliding In */}
                        <div className="hidden lg:flex items-center absolute left-0 top-1/2 -translate-y-1/2 overflow-hidden pr-2">
                          <div className="transition-transform duration-500 ease-rise -translate-x-full translate-y-full -rotate-45 group-hover:rotate-0 group-hover:translate-x-0 group-hover:translate-y-0">
                            <ArrowUpRight className="w-9 h-9 xl:w-11 xl:h-11 stroke-[1.75]" />
                          </div>
                        </div>

                        <div className="transition-transform duration-500 ease-rise lg:group-hover:translate-x-12 xl:group-hover:translate-x-14">
                          <div className="text-xs font-medium text-grey-300 group-hover:text-mint transition-colors mb-1">
                            {pillar.code}
                          </div>
                          <h3 className="text-current text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-primary font-medium tracking-tight leading-none">
                            {pillar.title}
                          </h3>
                        </div>
                      </div>
                    </div>

                    {/* Concrete Technical Tags */}
                    <div className="flex flex-wrap items-center gap-1.5 xl:justify-end pl-16 lg:pl-0 shrink-0">
                      {pillar.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1.5 rounded-full text-xs font-medium tracking-tight bg-white text-grey-900 group-hover:bg-white/15 group-hover:text-white backdrop-blur-sm transition-colors duration-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Full-Bleed Photo Pill Reveal on Hover (absolute so image never inflates row height) */}
                  <div className="absolute inset-0 rounded-3xl lg:rounded-full overflow-hidden z-10 bg-black opacity-0 transition-opacity duration-500 ease-rise group-hover:opacity-100 pointer-events-none">
                    <div className="relative w-full h-full opacity-55 transition-transform duration-700 ease-rise group-hover:scale-105">
                      <img
                        src={pillar.image}
                        alt=""
                        aria-hidden="true"
                        loading="lazy"
                        className="absolute inset-0 w-full h-full object-cover"
                      />
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>

          {/* Mobile CTA */}
          <div className="col-span-12 md:hidden mt-3">
            <MorphButton label="Lihat Semua Pilar" to="/research" variant="white" fullWidthMobile />
          </div>
        </div>
      </div>
    </section>
  );
};
