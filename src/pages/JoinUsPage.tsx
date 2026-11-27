import React, { useState } from 'react';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { JOIN_PATHWAYS, LAB_CONFIG, LAB_CULTURE_PILLARS } from '../data/siteData';
import { MorphButton } from '../components/MorphButton';

const INTEREST_TAGS = [
  'Quantum & Computational Materials',
  'Compute Infrastructure & SysAdmin',
  'Web Engineering & DevOps',
  'Study Group',
  'Kolaborasi Tugas Akhir (TA)',
  'Asisten Praktikum Pengolahan Sinyal',
];

export const JoinUsPage: React.FC = () => {
  const [selectedInterests, setSelectedInterests] = useState<string[]>([
    'Quantum & Computational Materials',
    'Study Group',
  ]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [nimProdi, setNimProdi] = useState('');
  const [githubHandle, setGithubHandle] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const toggleInterest = (tag: string) => {
    setSelectedInterests((prev) =>
      prev.includes(tag) ? prev.filter((item) => item !== tag) : [...prev, tag]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="pt-28 lg:pt-36 pb-16 px-4 md:px-7 space-y-12">
      {/* Culture & Join Pathways */}
      <div className="border-b border-grey-200 pb-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <span className="inline-flex px-3.5 py-1 rounded-full bg-mint text-grey-900 text-xs font-semibold mb-4">
            Jalur Bergabung &amp; Kolaborasi
          </span>
          <h1 className="text-5xl md:text-7xl xl:text-8xl font-primary font-medium tracking-tight leading-[0.94]">
            Join COMICS LAB
          </h1>
        </div>
        <p className="text-grey-300 max-w-lg text-base md:text-lg leading-snug">
          Kami mencari mahasiswa S1 yang senang menulis kode ilmiah, mengoprek server Linux, atau
          membangun platform web—belajar bersama dalam budaya riset terbuka.
        </p>
      </div>

      {/* 3 Join Pathways Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {JOIN_PATHWAYS.map((path, idx) => (
          <div
            key={path.id}
            className={`rounded-3xl p-7 md:p-8 flex flex-col justify-between gap-6 ${
              idx === 0
                ? 'bg-grey-900 text-white'
                : idx === 1
                  ? 'bg-mint text-grey-900'
                  : 'bg-white text-grey-900'
            }`}
          >
            <div>
              <span
                className={`inline-flex px-3 py-1 rounded-full text-xs font-semibold mb-4 ${
                  idx === 0 ? 'bg-mint text-grey-900' : 'bg-grey-900 text-white'
                }`}
              >
                {path.badge}
              </span>
              <h2 className="text-2xl md:text-3xl font-medium tracking-tight mb-3">{path.title}</h2>
              <p className={`text-sm leading-relaxed ${idx === 0 ? 'text-white/80' : 'opacity-85'}`}>
                {path.summary}
              </p>
            </div>
            <div
              className={`text-xs font-medium pt-4 border-t ${
                idx === 0 ? 'border-white/15 text-white/70' : 'border-black/10 opacity-75'
              }`}
            >
              {path.criteria}
            </div>
          </div>
        ))}
      </div>

      {/* Lab Culture Highlights */}
      <div className="bg-white rounded-3xl p-8 md:p-10">
        <h2 className="text-2xl md:text-3xl font-medium tracking-tight mb-6">
          Budaya Kerja di Laboratorium
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {LAB_CULTURE_PILLARS.map((item) => (
            <div key={item.title} className="rounded-2xl bg-grey-100 p-5">
              <h3 className="text-lg font-medium tracking-tight mb-2">{item.title}</h3>
              <p className="text-sm text-grey-300 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Contact Info + Application Form */}
      <div className="grid grid-cols-12 gap-8">
        <div className="col-span-12 lg:col-span-5 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="bg-white rounded-2xl p-6">
              <div className="text-xs font-semibold uppercase tracking-wider text-grey-300 mb-1">
                Afiliasi &amp; Lokasi Lab
              </div>
              <h3 className="text-xl font-medium tracking-tight mb-1">{LAB_CONFIG.affiliation}</h3>
              <p className="text-sm text-grey-300">{LAB_CONFIG.roomLocation}</p>
            </div>

            <div className="bg-white rounded-2xl p-6">
              <div className="text-xs font-semibold uppercase tracking-wider text-grey-300 mb-1">
                Email Resmi
              </div>
              <a
                href={`mailto:${LAB_CONFIG.email}`}
                className="text-xl font-medium tracking-tight text-grey-900 hover:underline"
              >
                {LAB_CONFIG.email}
              </a>
            </div>

            <div className="bg-white rounded-2xl p-6">
              <div className="text-xs font-semibold uppercase tracking-wider text-grey-300 mb-2">
                Organisasi &amp; Portal Aktif
              </div>
              <div className="flex flex-col gap-2 text-sm font-medium">
                <a
                  href={LAB_CONFIG.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-between hover:underline"
                >
                  <span>GitHub: github.com/ComicsLab222</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <a
                  href={LAB_CONFIG.lmsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-between hover:underline"
                >
                  <span>LMS Praktikum: lms.fiskomlab.com</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <a
                  href={LAB_CONFIG.iotUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-between hover:underline"
                >
                  <span>Portal IoT MQTT: iot.fiskomlab.com</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="col-span-12 lg:col-span-7">
          <div className="bg-grey-900 text-white rounded-3xl p-7 md:p-10">
            {submitted ? (
              <div className="py-16 text-center flex flex-col items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-mint text-grey-900 flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h2 className="text-3xl md:text-4xl font-medium tracking-tight">
                  Minat bergabung tercatat, {name || 'Rekan'}!
                </h2>
                <p className="text-white/75 max-w-md text-sm md:text-base">
                  Terima kasih telah memilih jalur{' '}
                  <strong className="text-white">
                    {selectedInterests.join(', ') || 'COMICS LAB'}
                  </strong>
                  . Untuk tindak lanjut langsung, silakan kirim portofolio atau pertanyaan ke{' '}
                  <a href={`mailto:${LAB_CONFIG.email}`} className="text-mint underline">
                    {LAB_CONFIG.email}
                  </a>
                  .
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setEmail('');
                    setNimProdi('');
                    setGithubHandle('');
                    setMessage('');
                  }}
                  className="mt-4 px-5 py-2.5 rounded-full bg-white text-grey-900 text-sm font-medium"
                >
                  Kirim formulir lain
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-white/80 mb-3">
                    Pilih Pilar atau Jalur yang Diminati
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {INTEREST_TAGS.map((tag) => {
                      const active = selectedInterests.includes(tag);
                      return (
                        <button
                          key={tag}
                          type="button"
                          onClick={() => toggleInterest(tag)}
                          className={`px-4 py-2 rounded-full text-xs md:text-sm font-medium transition-colors ${
                            active
                              ? 'bg-mint text-grey-900'
                              : 'bg-grey-400 text-white/80 hover:bg-white/15'
                          }`}
                        >
                          {tag}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-white/70 mb-1.5">
                      Nama Lengkap *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Nama Mahasiswa / Kolaborator"
                      className="w-full rounded-2xl bg-grey-400 px-4 py-3.5 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-mint/50"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-white/70 mb-1.5">
                      Email Aktif *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="nama@student.telkomuniversity.ac.id"
                      className="w-full rounded-2xl bg-grey-400 px-4 py-3.5 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-mint/50"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-white/70 mb-1.5">
                      Prodi / Angkatan
                    </label>
                    <input
                      type="text"
                      value={nimProdi}
                      onChange={(e) => setNimProdi(e.target.value)}
                      placeholder="Teknik Fisika / 2024"
                      className="w-full rounded-2xl bg-grey-400 px-4 py-3.5 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-mint/50"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-white/70 mb-1.5">
                      Username GitHub / Portofolio
                    </label>
                    <input
                      type="text"
                      value={githubHandle}
                      onChange={(e) => setGithubHandle(e.target.value)}
                      placeholder="https://github.com/username"
                      className="w-full rounded-2xl bg-grey-400 px-4 py-3.5 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-mint/50"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-white/70 mb-1.5">
                    Ceritakan Minat Teknis atau Rencana Riset / TA *
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Contoh: Saya tertarik mendalami Quantum Machine Learning dengan PennyLane atau membantu administrasi klaster Linux lab..."
                    className="w-full rounded-2xl bg-grey-400 px-4 py-3.5 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-mint/50 resize-none"
                  />
                </div>

                <MorphButton label="Kirim Minat Bergabung" type="submit" variant="mint" fullWidthMobile />
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
