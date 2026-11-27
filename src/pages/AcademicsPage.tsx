import React from 'react';
import { ArrowRight, ArrowUpRight, Radio, Terminal } from 'lucide-react';
import { ACADEMICS_DATA, LAB_CONFIG, LAB_IMAGES } from '../data/siteData';
import { MorphButton } from '../components/MorphButton';

export const AcademicsPage: React.FC = () => {
  return (
    <div className="pt-28 lg:pt-36 pb-16 px-4 md:px-7 space-y-10">
      {/* Header */}
      <div className="border-b border-grey-200 pb-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <span className="inline-flex px-3.5 py-1 rounded-full bg-mint text-grey-900 text-xs font-semibold mb-4">
            Teaching &amp; Talent Pipeline
          </span>
          <h1 className="text-5xl md:text-7xl xl:text-8xl font-primary font-medium tracking-tight leading-[0.94]">
            Akademik &amp; Praktikum
          </h1>
        </div>
        <p className="text-grey-300 max-w-lg text-base md:text-lg leading-snug">
          {ACADEMICS_DATA.overview}
        </p>
      </div>

      {/* Practicum Overview + Active Student Access Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-white rounded-3xl p-8 md:p-10 flex flex-col justify-between gap-6">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-grey-300">
              Mata Kuliah Resmi Prodi
            </span>
            <h2 className="text-3xl md:text-4xl font-medium tracking-tight mt-2 mb-4">
              Praktikum Pengolahan Sinyal Komputasional
            </h2>
            <p className="text-grey-300 text-base leading-relaxed mb-6">
              Mahasiswa Teknik Fisika Telkom University mempelajari analisis sinyal fisis secara
              komputasional—mulai dari representasi waktu-diskrit, transformasi spektral FFT,
              desain filter digital, hingga pipeline pemrosesan data modern.
            </p>
          </div>

          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-grey-300 mb-3">
              Lingkungan &amp; Perangkat Ajar
            </div>
            <div className="flex flex-wrap gap-2">
              {ACADEMICS_DATA.practicumTools.map((tool) => (
                <span
                  key={tool}
                  className="px-3.5 py-1.5 rounded-full bg-grey-100 text-grey-900 text-xs font-medium"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Active Student Access Card */}
        <div className="lg:col-span-5 bg-grey-900 text-white rounded-3xl p-8 md:p-10 flex flex-col justify-between gap-6 relative overflow-hidden">
          <div className="relative z-10">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-mint text-grey-900 text-xs font-semibold mb-4">
              <Terminal className="w-3.5 h-3.5" />
              Akses Mahasiswa Aktif
            </span>
            <h2 className="text-2xl md:text-3xl font-medium tracking-tight mb-3">
              Portal LMS &amp; Broker IoT Praktikum
            </h2>
            <p className="text-white/75 text-sm md:text-base leading-relaxed">
              Seluruh modul komputasi, dataset sinyal, dan eksperimen telemetri sensor untuk
              peserta aktif Praktikum Pengolahan Sinyal diakses melalui infrastruktur eksternal lab.
            </p>
          </div>

          <div className="relative z-10 space-y-3">
            <a
              href={LAB_CONFIG.lmsUrl}
              target="_blank"
              rel="noreferrer"
              className="w-full flex items-center justify-between px-5 py-3.5 rounded-2xl bg-mint text-grey-900 font-semibold text-sm hover:bg-white transition-colors"
            >
              <span>Buka Portal LMS Praktikum (lms.fiskomlab.com)</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" />
            </a>
            <a
              href={LAB_CONFIG.iotUrl}
              target="_blank"
              rel="noreferrer"
              className="w-full flex items-center justify-between px-5 py-3.5 rounded-2xl bg-grey-400 text-white font-medium text-sm hover:bg-white/15 transition-colors"
            >
              <span className="inline-flex items-center gap-2">
                <Radio className="w-4 h-4 text-mint" />
                Portal IoT MQTT (iot.fiskomlab.com)
              </span>
              <ArrowUpRight className="w-4 h-4 shrink-0" />
            </a>
          </div>
        </div>
      </div>

      {/* 4 Practicum Module Highlights */}
      <div>
        <h2 className="text-3xl md:text-4xl font-medium tracking-tight mb-6">
          Highlight Modul Praktikum
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {ACADEMICS_DATA.practicumModules.map((mod) => (
            <div key={mod.code} className="bg-white rounded-3xl p-6 flex flex-col gap-3">
              <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-grey-100 text-grey-900 w-fit">
                {mod.code}
              </span>
              <h3 className="text-xl font-medium tracking-tight leading-snug">{mod.title}</h3>
              <p className="text-sm text-grey-300 leading-relaxed">{mod.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Study Group & Talent Pipeline */}
      <div id="pipeline" className="bg-white rounded-3xl p-8 md:p-12">
        <div className="grid grid-cols-12 gap-8 items-center mb-8">
          <div className="col-span-12 lg:col-span-7">
            <span className="inline-flex px-3 py-1 rounded-full bg-mint text-grey-900 text-xs font-semibold mb-3">
              Talent Pipeline
            </span>
            <h2 className="text-3xl md:text-5xl font-medium tracking-tight leading-[0.98] mb-3">
              Dari Ruang Praktikum Menuju Riset &amp; Rekayasa Nyata
            </h2>
            <p className="text-grey-300 text-base leading-relaxed">
              Praktikum Pengolahan Sinyal adalah pintu masuk awal bagi mahasiswa S1 untuk
              mengenal komputasi ilmiah sebelum berkembang ke Study Group dan riset inti COMICS LAB.
            </p>
          </div>
          <div className="col-span-12 lg:col-span-5">
            <div className="rounded-2xl overflow-hidden aspect-16/9 bg-grey-800">
              <img
                src={LAB_IMAGES.team}
                alt="Kolaborasi Study Group dan asisten COMICS LAB"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {ACADEMICS_DATA.talentPipeline.map((stage, idx) => (
            <div
              key={stage.step}
              className="rounded-2xl bg-grey-100 p-6 flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-2xl font-medium tracking-tight text-grey-900">
                    {stage.step}
                  </span>
                  {idx < ACADEMICS_DATA.talentPipeline.length - 1 && (
                    <ArrowRight className="w-5 h-5 text-grey-300 hidden md:block" />
                  )}
                </div>
                <h3 className="text-xl font-medium tracking-tight mb-2">{stage.stage}</h3>
                <p className="text-sm text-grey-300 leading-relaxed">{stage.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 flex justify-end">
          <MorphButton label="Daftar Study Group / Lab" to="/join-us" variant="dark" />
        </div>
      </div>
    </div>
  );
};
