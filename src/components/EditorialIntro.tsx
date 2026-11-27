import React from 'react';
import { motion } from 'framer-motion';
import { LAB_IMAGES } from '../data/siteData';
import { MorphButton } from './MorphButton';

export const EditorialIntro: React.FC = () => {
  return (
    <section className="w-full py-12 xl:py-24">
      <div className="w-full px-4 md:px-7">
        <div className="w-full flex justify-between items-start flex-col-reverse md:flex-row gap-x-5 gap-y-6">
          {/* Mobile CTA Buttons */}
          <div className="flex flex-wrap gap-3 w-full md:hidden">
            <MorphButton label="Eksplorasi Pilar" to="/research" variant="white" fullWidthMobile />
            <MorphButton label="Tim & Pembimbing" to="/people" variant="ghost" fullWidthMobile />
          </div>

          {/* Left Description Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, ease: [0.135, 0.9, 0.15, 1] }}
            className="w-full md:mt-2 max-w-sm xl:max-w-xl"
          >
            <p className="text-grey-900 text-lg xl:text-2xl font-primary font-medium tracking-tight leading-snug text-balance">
              Ekosistem riset dan rekayasa mahasiswa S1 Teknik Fisika Telkom University—menyatukan
              sains kuantum, klaster komputasi, dan perangkat lunak web, dibimbing oleh peneliti
              BRIN bidang Kuantum &amp; Komputasi.
            </p>
          </motion.div>

          {/* Right Giant Headline + Inline Image + Desktop CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.75, delay: 0.08, ease: [0.135, 0.9, 0.15, 1] }}
            className="w-full grid max-w-[24rem] md:max-w-[36rem] xl:max-w-[44rem] gap-y-4 md:gap-y-7"
          >
            <h2 className="text-grey-900 text-5xl lg:text-6xl xl:text-7xl font-primary font-medium tracking-tight leading-[0.95] text-balance">
              <span className="inline-flex flex-wrap items-center gap-x-3 gap-y-2">
                <span>Full-Stack</span>
                <span>Scientific</span>
                <span>Computing</span>
                <span className="inline-block relative overflow-hidden rounded-[15%] w-12 h-12 md:w-16 md:h-16 xl:w-20 xl:h-20 bg-black/10 shrink-0 align-middle">
                  <img
                    src={LAB_IMAGES.math}
                    alt="Pemodelan ilmiah dan komputasi COMICS LAB"
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </span>
              </span>
            </h2>

            <div className="hidden md:flex flex-wrap items-center gap-4">
              <MorphButton label="Eksplorasi Pilar" to="/research" variant="white" />
              <MorphButton label="Tim & Pembimbing" to="/people" variant="ghost" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
