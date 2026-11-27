import React from 'react';
import { Link } from 'react-router-dom';
import { LAB_IMAGES } from '../data/siteData';
import { useCursor } from '../context/CursorContext';

const MARQUEE_ITEMS = [
  {
    text: 'Build in Public',
    image: LAB_IMAGES.cluster,
    alt: 'Infrastruktur klaster komputasi COMICS LAB',
  },
  {
    text: 'Full-Stack Computing',
    image: LAB_IMAGES.quantum,
    alt: 'Simulasi kuantum dan material komputasional',
  },
];

export const KineticMarquee: React.FC = () => {
  const { setPillCursor } = useCursor();

  return (
    <section className="w-full py-4 lg:py-8 overflow-hidden">
      <Link
        to="/join-us"
        onMouseEnter={() => setPillCursor(true, 'Gabung COMICS LAB')}
        onMouseLeave={() => setPillCursor(false)}
        className="block w-full relative overflow-hidden"
      >
        <div className="animate-marquee-fast items-center">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center shrink-0">
              {[0, 1].map((rep) =>
                MARQUEE_ITEMS.map((item, idx) => (
                  <div
                    key={`${dup}-${rep}-${idx}`}
                    className="shrink-0 flex items-center gap-x-5 lg:gap-x-10 px-3 lg:px-6 pb-3 lg:pt-4 lg:pb-8"
                  >
                    <span className="text-grey-900 text-6xl sm:text-7xl lg:text-8.5xl xl:text-10xl font-primary font-medium tracking-tight leading-[0.9] whitespace-nowrap">
                      {item.text}
                    </span>
                    <div className="shrink-0 rounded-2xl lg:rounded-3xl overflow-hidden w-20 h-20 sm:w-24 sm:h-24 md:w-32 md:h-32 lg:w-44 lg:h-44 xl:w-52 xl:h-52 bg-grey-200">
                      <img
                        src={item.image}
                        alt={item.alt}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                ))
              )}
            </div>
          ))}
        </div>
      </Link>
    </section>
  );
};
