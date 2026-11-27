import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Cpu, GitBranch } from 'lucide-react';
import { ACTIVE_WORKS } from '../data/siteData';
import { useCursor } from '../context/CursorContext';
import { MorphButton } from './MorphButton';

export const FeaturedWorkSection: React.FC = () => {
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const [scrollActiveId, setScrollActiveId] = useState<number>(ACTIVE_WORKS[0].id);
  const [offsetY, setOffsetY] = useState<number>(0);

  const cardRefs = useRef<Record<number, HTMLAnchorElement | null>>({});
  const titleRefs = useRef<Record<number, HTMLAnchorElement | null>>({});
  const listViewportRef = useRef<HTMLDivElement | null>(null);
  const listContentRef = useRef<HTMLDivElement | null>(null);
  const { setCircleCursor } = useCursor();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idAttr = Number(entry.target.getAttribute('data-work-id'));
            if (idAttr) setScrollActiveId(idAttr);
          }
        }
      },
      { rootMargin: '-38% 0px -38% 0px', threshold: 0.1 }
    );

    Object.values(cardRefs.current).forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const currentFocusId = hoveredId ?? scrollActiveId;

  useEffect(() => {
    const updateOffset = () => {
      const viewport = listViewportRef.current;
      const content = listContentRef.current;
      const activeEl = titleRefs.current[currentFocusId];
      if (!viewport || !content || !activeEl) return;

      const maxOffset = Math.max(0, content.scrollHeight - viewport.clientHeight);
      const targetCenter = activeEl.offsetTop + activeEl.offsetHeight / 2;
      const desiredOffset = targetCenter - viewport.clientHeight / 2;
      const clamped = Math.max(0, Math.min(maxOffset, desiredOffset));
      setOffsetY(clamped);
    };

    updateOffset();
    window.addEventListener('resize', updateOffset);
    return () => window.removeEventListener('resize', updateOffset);
  }, [currentFocusId]);

  return (
    <section className="w-full pb-12 xl:pb-24">
      <div className="w-full px-4 md:px-7">
        <div className="w-full bg-grey-900 rounded-3xl px-5 lg:px-8 xl:px-10 relative">
          <div className="grid grid-cols-12 gap-x-6 items-start">
            {/* Sticky Left Works Index (Desktop) */}
            <div className="hidden lg:flex lg:col-span-6 lg:sticky lg:top-0 lg:h-screen flex-col pt-24 xl:pt-28 pb-10 overflow-hidden">
              <h2 className="text-white text-md lg:text-lg xl:text-xl font-primary font-medium tracking-tight mb-6 relative z-30">
                Active Works &amp; Infrastructure
              </h2>

              <div ref={listViewportRef} className="relative flex-1 overflow-hidden pr-6">
                <div className="pointer-events-none absolute top-0 left-0 w-full h-12 z-20 bg-gradient-to-b from-grey-900 via-grey-900/75 to-transparent" />
                <div className="pointer-events-none absolute bottom-0 left-0 w-full h-16 z-20 bg-gradient-to-t from-grey-900 via-grey-900/85 to-transparent" />

                <div
                  ref={listContentRef}
                  className="flex flex-col gap-y-6 pt-4 pb-12 transition-transform duration-700 ease-rise"
                  style={{ transform: `translate3d(0, -${offsetY}px, 0)` }}
                >
                  {ACTIVE_WORKS.map((item) => {
                    const isFocused = currentFocusId === item.id;
                    const isHovered = hoveredId === item.id;
                    return (
                      <Link
                        key={item.id}
                        ref={(el) => {
                          titleRefs.current[item.id] = el;
                        }}
                        to={`/works/${item.slug}`}
                        onMouseEnter={() => setHoveredId(item.id)}
                        onMouseLeave={() => setHoveredId(null)}
                        className={`flex flex-col items-start gap-y-1 transition-all duration-500 ease-rise ${
                          isHovered
                            ? 'translate-x-3 opacity-100'
                            : isFocused
                              ? 'opacity-100'
                              : 'opacity-45 hover:opacity-100'
                        }`}
                      >
                        <span className="text-mint text-xs font-medium tracking-normal">
                          {item.status} · {item.category}
                        </span>
                        <span className="text-white text-3xl xl:text-4xl 2xl:text-5xl font-primary font-medium tracking-tight leading-[1.02]">
                          {item.title}
                        </span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Vertical Stack of 4:3 Work Cards */}
            <div className="col-span-12 lg:col-span-6 pt-7 pb-8 lg:py-10 flex flex-col gap-y-5 lg:gap-y-7">
              <div className="mb-1 lg:hidden">
                <h2 className="text-white text-lg font-primary font-medium tracking-tight">
                  Active Works &amp; Infrastructure
                </h2>
              </div>

              {ACTIVE_WORKS.map((item) => {
                const isCardActive = hoveredId === item.id;
                return (
                  <Link
                    key={item.id}
                    ref={(el) => {
                      cardRefs.current[item.id] = el;
                    }}
                    data-work-id={item.id}
                    to={`/works/${item.slug}`}
                    onMouseEnter={() => {
                      setHoveredId(item.id);
                      setCircleCursor(true);
                    }}
                    onMouseLeave={() => {
                      setHoveredId(null);
                      setCircleCursor(false);
                    }}
                    className={`grid group rounded-2xl overflow-hidden relative circle-mask-container ${
                      isCardActive ? 'is-active' : ''
                    }`}
                  >
                    {/* 4:3 Photo */}
                    <div className="col-start-1 row-start-1 transition-transform duration-700 ease-rise group-hover:scale-105">
                      <div className="relative overflow-hidden w-full aspect-4/3 bg-grey-800">
                        <img
                          src={item.image}
                          alt={item.imageAlt}
                          loading="lazy"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>

                    {/* Frosted Category & Status Pill */}
                    <div className="col-start-1 row-start-1 p-3 lg:p-5 z-30 flex justify-end items-start lg:items-end pointer-events-none">
                      <div className="shrink-0 inline-flex items-center rounded-full tracking-tight font-medium leading-none text-white bg-black/45 backdrop-blur-md text-xs lg:text-sm gap-x-2 py-2 px-3.5 border border-white/15">
                        <Cpu className="w-3.5 h-3.5" />
                        <span>{item.status}</span>
                        <span className="opacity-60">·</span>
                        <span>{item.category}</span>
                      </div>
                    </div>

                    {/* Mobile Overlay Title */}
                    <div className="col-start-1 row-start-1 p-4 z-30 relative flex justify-start items-end lg:hidden">
                      <div className="grid gap-y-1 relative z-20">
                        <span className="text-white/90 text-xs font-medium">{item.year}</span>
                        <span className="text-white text-2xl sm:text-3xl font-primary font-medium tracking-tight leading-none">
                          {item.title}
                        </span>
                      </div>
                      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/80 to-transparent z-10" />
                    </div>

                    {/* Signature Circle-Mask Brand Color Hover Reveal */}
                    <div
                      className="col-start-1 row-start-1 flex flex-col items-start justify-between z-40 p-5 lg:p-7 circle-mask"
                      style={{ backgroundColor: item.accentColor, color: item.textColor }}
                    >
                      <div className="text-current text-2xl lg:text-3xl xl:text-4xl font-primary font-medium tracking-tight leading-[1.02] max-w-[95%]">
                        {item.headline}
                      </div>

                      <div className="w-full flex items-end justify-between gap-4 mt-4">
                        <div className="flex flex-col">
                          <span className="text-xs font-semibold uppercase tracking-wider opacity-75">
                            {item.status} · {item.year}
                          </span>
                          <span className="text-lg lg:text-2xl font-semibold tracking-tight">
                            {item.shortTitle}
                          </span>
                        </div>

                        <div className="shrink-0 inline-flex items-center rounded-full tracking-tight font-medium leading-none text-current bg-black/10 backdrop-blur-sm text-xs lg:text-sm gap-x-2 py-2 px-3.5">
                          <GitBranch className="w-3.5 h-3.5" />
                          <span>{item.stack.slice(0, 2).join(' · ')}</span>
                        </div>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>

        {/* Centered CTA Button below Active Works */}
        <div className="flex justify-center mt-5 lg:mt-7">
          <MorphButton label="Eksplorasi Semua Works" to="/works" variant="white" fullWidthMobile />
        </div>
      </div>
    </section>
  );
};
