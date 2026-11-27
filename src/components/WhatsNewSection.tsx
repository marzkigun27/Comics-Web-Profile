import React from 'react';
import { Link } from 'react-router-dom';
import { Timer } from 'lucide-react';
import { LAB_IMAGES, LAB_NOTES } from '../data/siteData';
import { useCursor } from '../context/CursorContext';
import { MorphButton } from './MorphButton';

export const WhatsNewSection: React.FC = () => {
  const { setCircleCursor } = useCursor();

  return (
    <section className="w-full pb-12 xl:pb-24">
      <div className="w-full px-4 md:px-7">
        <div className="grid grid-cols-12 gap-y-6 md:gap-y-8">
          {/* Header Row */}
          <div className="col-span-12">
            <div className="grid grid-cols-12 md:border-b md:border-grey-200 md:pb-5 gap-y-4 items-end">
              <div className="col-span-12 md:col-span-9 flex items-end">
                <h2 className="text-grey-900 text-5xl sm:text-6xl md:text-7xl 2xl:text-8xl font-primary font-medium tracking-tight leading-[0.94] flex flex-wrap items-center gap-x-3 md:gap-x-4">
                  <span>Lab</span>
                  <span className="inline-block relative overflow-hidden rounded-xl md:rounded-2xl w-14 h-14 md:w-20 md:h-20 2xl:w-24 2xl:h-24 bg-black/10 shrink-0">
                    <img
                      src={LAB_IMAGES.terminal}
                      alt="Catatan riset dan rekayasa COMICS LAB"
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </span>
                  <span>Notes</span>
                </h2>
              </div>

              <div className="hidden md:flex md:col-span-3 items-center justify-end">
                <MorphButton label="Baca Semua Notes" to="/lab-notes" variant="white" />
              </div>
            </div>
          </div>

          {/* 3-Column Technical Lab Notes Grid */}
          <div className="col-span-12 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7">
            {LAB_NOTES.map((note) => (
              <Link
                key={note.slug}
                to={`/lab-notes/${note.slug}`}
                onMouseEnter={() => setCircleCursor(true)}
                onMouseLeave={() => setCircleCursor(false)}
                className="group w-full flex flex-col items-start gap-y-4 transition-transform duration-500 ease-rise hover:-translate-y-2 circle-mask-container"
              >
                {/* Square Cover Image with Signature Blurred Lens Hover */}
                <div className="w-full grid relative">
                  <div className="col-start-1 row-start-1 z-20 p-3.5">
                    <div className="inline-flex items-center font-primary font-medium tracking-tight leading-none rounded-full text-xs xl:text-sm px-3.5 py-1.5 text-white bg-black/45 backdrop-blur-md border border-white/15">
                      {note.category}
                    </div>
                  </div>

                  {/* Soft Blurred Zoom Circle Overlay on Hover */}
                  <div className="col-start-1 row-start-1 z-10 relative rounded-2xl lg:rounded-3xl overflow-hidden aspect-square pointer-events-none">
                    <div className="w-full h-full blur-md scale-115 circle-mask">
                      <img
                        src={note.image}
                        alt=""
                        aria-hidden="true"
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>

                  {/* Base Crisp Square Image */}
                  <div className="col-start-1 row-start-1 aspect-square relative rounded-2xl lg:rounded-3xl overflow-hidden bg-grey-800">
                    <img
                      src={note.image}
                      alt={note.imageAlt}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 ease-rise group-hover:scale-105"
                    />
                  </div>
                </div>

                {/* Author Pill + Read Time Pill + Title */}
                <div className="flex flex-col items-start gap-y-3">
                  <div className="flex items-center flex-wrap gap-1.5">
                    <div className="inline-flex items-center font-primary font-medium tracking-tight leading-none rounded-full text-xs xl:text-sm gap-x-2 px-3 py-1.5 text-grey-300 bg-white">
                      <div className="rounded-full overflow-hidden -ml-1 w-5 h-5 shrink-0 bg-grey-800">
                        <img
                          src={note.authorAvatar}
                          alt={note.author}
                          loading="lazy"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <span>{note.author}</span>
                    </div>

                    <div className="inline-flex items-center font-primary font-medium tracking-tight leading-none rounded-full text-xs xl:text-sm gap-x-1.5 px-3 py-1.5 text-grey-300 bg-white">
                      <Timer className="w-3.5 h-3.5" />
                      <span>{note.readTime}</span>
                    </div>
                  </div>

                  <h3 className="text-grey-900 text-xl lg:text-2xl xl:text-3xl font-primary font-medium tracking-tight leading-[1.08] text-balance group-hover:text-grey-900/80 transition-colors">
                    {note.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>

          {/* Mobile CTA */}
          <div className="col-span-12 md:hidden mt-2">
            <MorphButton
              label="Baca Semua Notes"
              to="/lab-notes"
              variant="white"
              fullWidthMobile
            />
          </div>
        </div>
      </div>
    </section>
  );
};
