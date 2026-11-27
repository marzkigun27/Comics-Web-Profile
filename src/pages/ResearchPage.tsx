import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { FOCUS_PILLARS, LAB_CONFIG } from '../data/siteData';
import { MorphButton } from '../components/MorphButton';

export const ResearchPage: React.FC = () => {
  const { slug } = useParams();
  const activePillar = slug ? FOCUS_PILLARS.find((p) => p.slug === slug) : null;

  if (activePillar) {
    return (
      <div className="pt-28 lg:pt-36 pb-16 px-4 md:px-7">
        <Link
          to="/research"
          className="inline-flex items-center gap-2 text-sm font-medium text-grey-300 hover:text-grey-900 mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Kembali ke Tiga Pilar Riset
        </Link>

        {/* Pillar Hero */}
        <div className="bg-grey-900 text-white rounded-3xl p-8 md:p-14 grid grid-cols-12 gap-8 items-center mb-8">
          <div className="col-span-12 lg:col-span-7 flex flex-col gap-y-5">
            <span className="inline-flex w-fit px-3.5 py-1 rounded-full bg-mint text-grey-900 text-xs font-semibold">
              {activePillar.code}
            </span>
            <h1 className="text-4xl md:text-6xl xl:text-7xl font-medium tracking-tight leading-[0.95]">
              {activePillar.title}
            </h1>
            <p className="text-lg md:text-xl text-white/80 max-w-2xl leading-relaxed">
              {activePillar.tagline}
            </p>
            <div className="flex flex-wrap gap-2">
              {activePillar.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3.5 py-1.5 rounded-full bg-white/10 text-white text-xs font-medium border border-white/15"
                >
                  {tag}
                </span>
              ))}
            </div>
            <div className="pt-2 flex flex-wrap gap-3">
              <MorphButton label="Gabung Pilar Ini" to="/join-us" variant="mint" />
              <MorphButton label="Lihat Active Works" to="/works" variant="white" />
            </div>
          </div>

          <div className="col-span-12 lg:col-span-5">
            <div className="rounded-2xl overflow-hidden aspect-square bg-grey-800">
              <img
                src={activePillar.image}
                alt={activePillar.imageAlt}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Overview & Deliverables */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8">
          <div className="lg:col-span-7 bg-white rounded-3xl p-8 md:p-10">
            <h2 className="text-3xl font-medium tracking-tight mb-4">Cakupan &amp; Visi Teknis</h2>
            <p className="text-grey-300 text-base md:text-lg leading-relaxed mb-6">
              {activePillar.description}
            </p>
            <div className="p-5 rounded-2xl bg-grey-100 text-sm text-grey-900 leading-relaxed">
              <strong className="font-semibold">Ekosistem Terintegrasi:</strong> Pilar ini
              terhubung langsung dengan dua pilar lainnya dalam semangat{' '}
              <em>Full-Stack Scientific Computing</em> di {LAB_CONFIG.affiliation}.
            </div>
          </div>

          <div className="lg:col-span-5 bg-white rounded-3xl p-8 md:p-10 flex flex-col justify-between gap-6">
            <div>
              <h2 className="text-2xl font-medium tracking-tight mb-5">Fokus Eksperimen</h2>
              <ul className="space-y-3.5">
                {activePillar.deliverables.map((d) => (
                  <li key={d} className="flex items-start gap-3 text-grey-900 font-medium text-sm md:text-base">
                    <CheckCircle2 className="w-5 h-5 text-grey-900 fill-mint shrink-0 mt-0.5" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-grey-300 mb-3">
                Tools &amp; Stack
              </h3>
              <div className="flex flex-wrap gap-2">
                {activePillar.toolsStack.map((tool) => (
                  <span
                    key={tool}
                    className="px-3 py-1.5 rounded-full bg-grey-100 text-grey-900 text-xs font-medium"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 6–12 Month Roadmap */}
        <div className="bg-white rounded-3xl p-8 md:p-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <span className="inline-flex px-3 py-1 rounded-full bg-mint text-grey-900 text-xs font-semibold mb-3">
                Roadmap 6–12 Bulan
              </span>
              <h2 className="text-3xl md:text-4xl font-medium tracking-tight">
                Milestone Pengembangan Pilar
              </h2>
            </div>
            <p className="text-sm text-grey-300 max-w-md">
              Target bertahap laboratorium riset mahasiswa S1 yang realistis, terbuka, dan terukur.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {activePillar.roadmap.map((item) => (
              <div key={item.phase} className="rounded-2xl bg-grey-100 p-6 flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-grey-900">{item.phase}</span>
                  <span className="px-2.5 py-0.5 rounded-full bg-grey-900 text-white text-[11px] font-medium">
                    {item.window}
                  </span>
                </div>
                <p className="text-sm text-grey-300 leading-relaxed">{item.milestone}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-28 lg:pt-36 pb-16 px-4 md:px-7">
      <div className="border-b border-grey-200 pb-8 mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <span className="inline-flex px-3.5 py-1 rounded-full bg-mint text-grey-900 text-xs font-semibold mb-4">
            Full-Stack Scientific Computing
          </span>
          <h1 className="text-5xl md:text-7xl xl:text-8xl font-primary font-medium tracking-tight leading-[0.94]">
            Fokus Riset &amp; Tiga Pilar
          </h1>
        </div>
        <p className="text-grey-300 max-w-md text-base md:text-lg leading-snug">
          Tiga pilar terpadu yang menyatukan riset sains kuantum &amp; material, infrastruktur
          klaster komputasi, dan rekayasa platform web—didampingi peneliti BRIN.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        {FOCUS_PILLARS.map((pillar) => (
          <Link
            key={pillar.slug}
            to={`/research/${pillar.slug}`}
            className="group bg-white rounded-3xl p-6 flex flex-col justify-between gap-6 hover:bg-grey-900 hover:text-white transition-colors duration-500 ease-rise"
          >
            <div>
              <div className="rounded-2xl overflow-hidden aspect-4/3 mb-5 bg-grey-800">
                <img
                  src={pillar.image}
                  alt={pillar.imageAlt}
                  className="w-full h-full object-cover transition-transform duration-700 ease-rise group-hover:scale-105"
                />
              </div>
              <div className="text-xs font-semibold text-grey-300 group-hover:text-mint mb-2">
                {pillar.code}
              </div>
              <div className="flex items-start justify-between gap-2 mb-3">
                <h2 className="text-2xl lg:text-3xl font-medium tracking-tight leading-tight">
                  {pillar.title}
                </h2>
                <ArrowUpRight className="w-6 h-6 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
              <p className="text-sm text-grey-300 group-hover:text-white/75 leading-relaxed">
                {pillar.tagline}
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {pillar.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full text-xs font-medium bg-grey-100 text-grey-900 group-hover:bg-white/10 group-hover:text-white"
                >
                  {tag}
                </span>
              ))}
            </div>
          </Link>
        ))}
      </div>

      {/* Unified Ecosystem Banner */}
      <div className="bg-grey-900 text-white rounded-3xl p-8 md:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="max-w-2xl">
          <h2 className="text-2xl md:text-4xl font-medium tracking-tight mb-2">
            Bimbingan Riset oleh Peneliti BRIN (Kuantum &amp; Komputasi)
          </h2>
          <p className="text-white/75 text-sm md:text-base leading-relaxed">
            Seluruh arah riset pada pilar Quantum &amp; Computational Materials didampingi oleh
            peneliti pembimbing dari BRIN bersama dosen pembina {LAB_CONFIG.affiliation}.
          </p>
        </div>
        <MorphButton label="Lihat Pembimbing & Tim" to="/people" variant="mint" />
      </div>
    </div>
  );
};
