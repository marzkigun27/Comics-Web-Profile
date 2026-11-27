import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { HERO_IMAGES } from '../data/siteData';
import { MorphButton } from './MorphButton';
import { ElectronCloudCanvas } from './ElectronCloudCanvas';

export const HeroSection: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState(0);
  const heroFrameRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="w-full py-0">
      <div className="w-full h-svh min-h-[640px] relative p-2">
        {/* Rounded Dark Hero Frame */}
        <div
          ref={heroFrameRef}
          className="w-full h-full relative overflow-hidden rounded-3xl bg-grey-900"
        >
          {/* Synchronized Blurred Cycling Campaign Photography Background */}
          <div className="absolute inset-0 overflow-hidden scale-105 blur-sm lg:blur-md">
            {HERO_IMAGES.map((src, idx) => (
              <img
                key={src}
                src={src}
                alt=""
                aria-hidden="true"
                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-rise ${
                  idx === activeIdx ? 'opacity-100' : 'opacity-0'
                }`}
              />
            ))}
          </div>

          {/* Deep Ink-Navy & Cobalt Scrim for Contrast */}
          <div className="absolute inset-0 bg-gradient-to-br from-grey-900/80 via-[#0e193d]/65 to-cobalt/45 z-10" />

          {/* Interactive Quantum Electron Cloud Simulation (Hero-Only Cursor Tracking) */}
          <ElectronCloudCanvas containerRef={heroFrameRef} />

          {/* Left-Aligned Hero Content */}
          <div className="relative z-20 w-full h-full flex flex-col justify-center items-start px-6 md:px-12 lg:px-16 pt-16 pb-12">
            {/* Giant Display Headline with Inline Synchronized Lab Photo */}
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.12, ease: [0.135, 0.9, 0.15, 1] }}
              className="flex flex-col items-start text-left text-white text-5xl sm:text-6xl md:text-7xl 2xl:text-8xl font-primary font-medium tracking-tight leading-[0.94]"
            >
              <span className="flex flex-wrap justify-start gap-x-3 md:gap-x-4">
                <span>Simulasi</span>
                <span>Kuantum,</span>
              </span>
              <span className="flex flex-wrap items-center justify-start gap-x-3 md:gap-x-4 mt-1">
                <span>Material</span>
                <span
                  onClick={() => setActiveIdx((prev) => (prev + 1) % HERO_IMAGES.length)}
                  title="Klik untuk ganti visual riset"
                  className="inline-block relative overflow-hidden rounded-xl md:rounded-2xl w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 2xl:w-24 2xl:h-24 bg-black/20 shrink-0 cursor-pointer ring-1 ring-white/20 shadow-lg"
                >
                  {HERO_IMAGES.map((src, idx) => (
                    <img
                      key={src}
                      src={src}
                      alt="Visualisasi riset komputasi COMICS LAB"
                      className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-rise ${
                        idx === activeIdx ? 'opacity-100 scale-100' : 'opacity-0 scale-110'
                      }`}
                    />
                  ))}
                </span>
                <span>&amp; Klaster</span>
              </span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.24, ease: [0.135, 0.9, 0.15, 1] }}
              className="text-white/90 text-base sm:text-lg md:text-xl xl:text-2xl font-primary font-medium tracking-tight mt-4 md:mt-5 text-left max-w-3xl text-balance"
            >
              Lab riset &amp; rekayasa komputasi mahasiswa S1 yang menjembatani simulasi saintifik,
              klaster komputasi mandiri, dan rekayasa perangkat lunak modern.
            </motion.p>

            {/* Primary & Secondary Hero CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.32, ease: [0.135, 0.9, 0.15, 1] }}
              className="flex flex-wrap items-center justify-start gap-3 mt-6 md:mt-8"
            >
              <MorphButton label="Explore Focus Areas" to="/research" variant="mint" />
              <MorphButton label="View Works / GitHub" to="/works" variant="white" />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
