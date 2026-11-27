import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { PIPELINE_CARDS } from '../data/siteData';

export const LegacyCardsSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mobileIdx, setMobileIdx] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const card0Y = useTransform(scrollYProgress, [0.15, 0.48], ['0%', '-135%']);
  const card0Rotate = useTransform(scrollYProgress, [0.15, 0.48], [4, -10]);
  const card0Scale = useTransform(scrollYProgress, [0.15, 0.48], [1, 0.92]);

  const card1Y = useTransform(scrollYProgress, [0.52, 0.86], ['0%', '-135%']);
  const card1Rotate = useTransform(scrollYProgress, [0.15, 0.48, 0.52, 0.86], [8, 2, 2, -10]);
  const card1Scale = useTransform(scrollYProgress, [0.15, 0.48, 0.52, 0.86], [0.97, 1, 1, 0.92]);

  const card2Rotate = useTransform(scrollYProgress, [0.52, 0.86], [12, 0]);
  const card2Scale = useTransform(scrollYProgress, [0.52, 0.86], [0.94, 1]);

  const cardTransforms = [
    { y: card0Y, rotate: card0Rotate, scale: card0Scale, zIndex: 30 },
    { y: card1Y, rotate: card1Rotate, scale: card1Scale, zIndex: 20 },
    { y: 0, rotate: card2Rotate, scale: card2Scale, zIndex: 10 },
  ];

  return (
    <section className="w-full py-0">
      {/* Mobile Carousel Version */}
      <div className="w-full py-12 px-4 md:px-7 lg:hidden">
        <div className="flex justify-center mb-5">
          <h2 className="text-grey-900 text-lg font-primary font-medium tracking-tight">
            Akademik &amp; Talent Pipeline
          </h2>
        </div>

        <div className="overflow-hidden">
          <div
            className="flex transition-transform duration-500 ease-rise"
            style={{ transform: `translate3d(-${mobileIdx * 100}%, 0, 0)` }}
          >
            {PIPELINE_CARDS.map((card) => (
              <div key={card.id} className="w-full shrink-0 px-1">
                <div
                  className={`w-full flex flex-col items-center text-center rounded-3xl p-7 ${card.bgClass} ${card.textClass}`}
                >
                  <div className="rounded-2xl overflow-hidden w-full aspect-4/3 relative mb-5 bg-grey-800">
                    <img
                      src={card.image}
                      alt={card.imageAlt}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h3 className="text-3xl font-primary font-medium tracking-tight leading-none mb-4">
                    {card.title}
                  </h3>
                  <div className="space-y-3">
                    {card.paragraphs.map((p, idx) => (
                      <p key={idx} className="text-sm font-primary leading-relaxed text-pretty">
                        {p}
                      </p>
                    ))}
                  </div>
                  {card.ctaHref && card.ctaLabel && (
                    <a
                      href={card.ctaHref}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-mint text-grey-900 text-xs font-semibold"
                    >
                      <span>{card.ctaLabel}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Progress Bar + Card Selector Dots */}
        <div className="mt-5 flex flex-col gap-3">
          <div className="w-full h-1 bg-grey-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-grey-900 transition-all duration-500 ease-rise"
              style={{ width: `${((mobileIdx + 1) / PIPELINE_CARDS.length) * 100}%` }}
            />
          </div>
          <div className="flex flex-wrap justify-center gap-2">
            {PIPELINE_CARDS.map((card, i) => (
              <button
                key={card.id}
                type="button"
                onClick={() => setMobileIdx(i)}
                className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                  mobileIdx === i
                    ? 'bg-grey-900 text-white'
                    : 'bg-white text-grey-900 hover:bg-grey-200'
                }`}
              >
                {card.title}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Desktop Sticky Scroll-Driven Tilted Card Stack */}
      <div ref={containerRef} className="hidden lg:block relative w-full h-[260vh]">
        <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col items-center justify-center">
          <div className="absolute top-12 xl:top-16 left-0 w-full flex justify-center z-40">
            <h2 className="text-grey-900 text-lg xl:text-xl font-primary font-medium tracking-tight">
              Akademik &amp; Talent Pipeline
            </h2>
          </div>

          <div className="relative w-full max-w-lg xl:max-w-xl aspect-square mt-8">
            {PIPELINE_CARDS.map((card, index) => {
              const t = cardTransforms[index];
              return (
                <motion.div
                  key={card.id}
                  style={{
                    y: t.y,
                    rotate: t.rotate,
                    scale: t.scale,
                    zIndex: t.zIndex,
                  }}
                  className="absolute inset-0 will-change-transform"
                >
                  <div
                    className={`w-full h-full flex flex-col items-center justify-center text-center rounded-3xl p-8 xl:py-10 xl:px-14 shadow-2xl ${card.bgClass} ${card.textClass}`}
                  >
                    <div className="rounded-2xl overflow-hidden w-40 h-40 xl:w-44 xl:h-44 relative mb-5 shrink-0 bg-grey-800">
                      <img
                        src={card.image}
                        alt={card.imageAlt}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <h3 className="text-4xl xl:text-5xl font-primary font-medium tracking-tight leading-none mb-4">
                      {card.title}
                    </h3>
                    <div className="space-y-3 max-w-md">
                      {card.paragraphs.map((p, idx) => (
                        <p key={idx} className="text-sm xl:text-base font-primary leading-relaxed text-pretty">
                          {p}
                        </p>
                      ))}
                    </div>
                    {card.ctaHref && card.ctaLabel && (
                      <a
                        href={card.ctaHref}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-5 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-mint text-grey-900 text-xs font-semibold hover:bg-white transition-colors"
                      >
                        <span>{card.ctaLabel}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
