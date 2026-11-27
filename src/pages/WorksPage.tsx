import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Cpu, GitBranch } from 'lucide-react';
import { ACTIVE_WORKS, WorkCategory } from '../data/siteData';
import { useCursor } from '../context/CursorContext';
import { MorphButton } from '../components/MorphButton';

const WORK_FILTERS: Array<'All' | WorkCategory> = [
  'All',
  'Quantum & Materials',
  'Infrastructure',
  'Web & DevOps',
];

export const WorksPage: React.FC = () => {
  const [filter, setFilter] = useState<'All' | WorkCategory>('All');
  const { setCircleCursor } = useCursor();

  const filtered = ACTIVE_WORKS.filter((item) =>
    filter === 'All' ? true : item.category === filter
  );

  return (
    <div className="pt-28 lg:pt-36 pb-16 px-4 md:px-7">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-grey-200 pb-8 mb-10">
        <div>
          <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-mint text-grey-900 text-xs font-semibold mb-4">
            Build in Public · Active Initiatives
          </span>
          <h1 className="text-5xl md:text-7xl xl:text-8xl font-primary font-medium tracking-tight leading-[0.94] text-grey-900">
            Works &amp; Infrastructure
          </h1>
        </div>

        <div className="flex flex-wrap gap-2">
          {WORK_FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-full text-sm font-medium tracking-tight transition-colors ${
                filter === f
                  ? 'bg-grey-900 text-white'
                  : 'bg-white text-grey-900 hover:bg-mint'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((item) => (
          <Link
            key={item.id}
            to={`/works/${item.slug}`}
            onMouseEnter={() => setCircleCursor(true)}
            onMouseLeave={() => setCircleCursor(false)}
            className="group flex flex-col gap-y-3"
          >
            <div className="grid rounded-2xl overflow-hidden relative circle-mask-container">
              <div className="col-start-1 row-start-1 aspect-4/3 bg-grey-800 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  className="w-full h-full object-cover transition-transform duration-700 ease-rise group-hover:scale-105"
                />
              </div>

              <div className="col-start-1 row-start-1 p-3.5 z-30 flex justify-end items-end pointer-events-none">
                <div className="inline-flex items-center rounded-full tracking-tight font-medium text-white bg-black/50 backdrop-blur-md text-xs gap-x-2 py-1.5 px-3 border border-white/15">
                  <Cpu className="w-3 h-3" />
                  <span>{item.status}</span>
                </div>
              </div>

              <div
                className="col-start-1 row-start-1 flex flex-col justify-between p-5 z-40 circle-mask"
                style={{ backgroundColor: item.accentColor, color: item.textColor }}
              >
                <div className="text-2xl lg:text-3xl font-medium tracking-tight leading-tight">
                  {item.headline}
                </div>
                <div className="text-xs font-semibold uppercase tracking-wider opacity-75">
                  Lihat Arsitektur &amp; Progres →
                </div>
              </div>
            </div>

            <div className="flex items-baseline justify-between gap-2 px-1">
              <h2 className="text-2xl font-medium tracking-tight text-grey-900">{item.title}</h2>
              <span className="text-xs font-medium text-grey-300">{item.year}</span>
            </div>
            <p className="text-sm text-grey-300 px-1 leading-snug">{item.headline}</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export const WorkDetailPage: React.FC = () => {
  const { slug } = useParams();
  const work = ACTIVE_WORKS.find((w) => w.slug === slug) || ACTIVE_WORKS[0];
  const related = ACTIVE_WORKS.filter((w) => w.slug !== work.slug).slice(0, 3);

  return (
    <div className="pt-28 lg:pt-36 pb-16 px-4 md:px-7">
      <Link
        to="/works"
        className="inline-flex items-center gap-2 text-sm font-medium text-grey-300 hover:text-grey-900 mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        Kembali ke semua Works
      </Link>

      {/* Hero Card */}
      <div
        className="rounded-3xl p-7 md:p-12 lg:p-16 mb-8 grid grid-cols-12 gap-8 items-center"
        style={{ backgroundColor: work.accentColor, color: work.textColor }}
      >
        <div className="col-span-12 lg:col-span-7 flex flex-col gap-y-5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-grey-900 text-white text-xs font-semibold">
              {work.status}
            </span>
            <span className="px-3 py-1 rounded-full bg-black/10 text-xs font-semibold">
              {work.category}
            </span>
            <span className="px-3 py-1 rounded-full bg-black/10 text-xs font-semibold">
              {work.year}
            </span>
          </div>
          <h1 className="text-4xl md:text-6xl xl:text-7xl font-primary font-medium tracking-tight leading-[0.95]">
            {work.title}
          </h1>
          <p className="text-base md:text-lg max-w-2xl opacity-85 leading-relaxed">{work.summary}</p>
          <div className="flex flex-wrap gap-3 pt-2">
            {work.liveUrl && (
              <a
                href={work.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-3xl bg-grey-900 text-white text-sm font-medium hover:rounded-xl transition-[border-radius] duration-500 ease-rise"
              >
                <span>Buka Portal Aktif</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            )}
            <a
              href={work.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-3xl bg-white text-grey-900 text-sm font-medium hover:rounded-xl transition-[border-radius] duration-500 ease-rise"
            >
              <GitBranch className="w-4 h-4" />
              <span>GitHub ComicsLab222</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="col-span-12 lg:col-span-5">
          <div className="rounded-2xl overflow-hidden aspect-4/3 shadow-xl bg-grey-800">
            <img src={work.image} alt={work.imageAlt} className="w-full h-full object-cover" />
          </div>
        </div>
      </div>

      {/* Highlights Strip */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
        {work.highlights.map((h) => (
          <div key={h.label} className="bg-grey-900 text-white rounded-3xl p-7 md:p-9">
            <div className="text-3xl md:text-4xl font-medium tracking-tight text-mint mb-2">
              {h.value}
            </div>
            <div className="text-sm md:text-base text-white/80 font-medium">{h.label}</div>
          </div>
        ))}
      </div>

      {/* Architecture & Current Progress */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-14">
        <div className="bg-white rounded-3xl p-8 md:p-10">
          <h2 className="text-2xl md:text-3xl font-medium tracking-tight mb-4">
            Desain Arsitektur &amp; Alur Kerja
          </h2>
          <p className="text-grey-300 leading-relaxed text-base">{work.architecture}</p>
        </div>
        <div className="bg-white rounded-3xl p-8 md:p-10">
          <h2 className="text-2xl md:text-3xl font-medium tracking-tight mb-4">
            Status &amp; Progres Berjalan
          </h2>
          <p className="text-grey-300 leading-relaxed text-base mb-5">{work.currentProgress}</p>
          <div className="flex flex-wrap gap-2">
            {work.stack.map((s) => (
              <span
                key={s}
                className="px-3.5 py-1.5 rounded-full bg-grey-100 text-grey-900 text-xs font-medium"
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* More Initiatives */}
      <div className="border-t border-grey-200 pt-10">
        <div className="flex items-center justify-between mb-6 gap-4 flex-wrap">
          <h2 className="text-3xl md:text-4xl font-medium tracking-tight">
            Inisiatif Aktif Lainnya
          </h2>
          <MorphButton label="Gabung Tim Pengembang" to="/join-us" variant="dark" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {related.map((item) => (
            <Link key={item.id} to={`/works/${item.slug}`} className="group block">
              <div className="rounded-2xl overflow-hidden aspect-4/3 mb-3 bg-grey-800">
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  className="w-full h-full object-cover transition-transform duration-500 ease-rise group-hover:scale-105"
                />
              </div>
              <div className="text-xs font-semibold text-grey-300 mb-1">
                {item.status} · {item.category}
              </div>
              <div className="text-xl font-medium tracking-tight">{item.title}</div>
              <div className="text-sm text-grey-300">{item.headline}</div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};
