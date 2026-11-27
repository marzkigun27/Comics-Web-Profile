import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Timer } from 'lucide-react';
import { LAB_NOTES } from '../data/siteData';
import { useCursor } from '../context/CursorContext';
import { MorphButton } from '../components/MorphButton';

const NOTE_CATEGORIES = ['All', 'Infrastructure', 'Quantum & Materials', 'Signal Processing'];

export const LabNotesPage: React.FC = () => {
  const { slug } = useParams();
  const [selectedCat, setSelectedCat] = useState('All');
  const { setCircleCursor } = useCursor();

  if (slug) {
    const note = LAB_NOTES.find((n) => n.slug === slug) || LAB_NOTES[0];
    return (
      <article className="pt-28 lg:pt-36 pb-16 px-4 md:px-7 max-w-4xl mx-auto">
        <Link
          to="/lab-notes"
          className="inline-flex items-center gap-2 text-sm font-medium text-grey-300 hover:text-grey-900 mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Kembali ke semua Lab Notes
        </Link>

        <div className="flex flex-wrap items-center gap-2 mb-4">
          <span className="px-3.5 py-1 rounded-full bg-mint text-grey-900 text-xs font-semibold">
            {note.category}
          </span>
          <span className="px-3.5 py-1 rounded-full bg-white text-grey-300 text-xs font-medium inline-flex items-center gap-1.5">
            <Timer className="w-3.5 h-3.5" /> {note.readTime}
          </span>
          <span className="text-xs text-grey-300">{note.date}</span>
        </div>

        <h1 className="text-4xl md:text-6xl font-medium tracking-tight leading-[0.98] mb-6">
          {note.title}
        </h1>

        <div className="flex items-center gap-3 mb-8">
          <img
            src={note.authorAvatar}
            alt={note.author}
            className="w-11 h-11 rounded-full object-cover bg-grey-800"
          />
          <div>
            <div className="font-medium text-grey-900 leading-tight">{note.author}</div>
            <div className="text-xs text-grey-300">{note.authorRole}</div>
          </div>
        </div>

        <div className="rounded-3xl overflow-hidden aspect-16/9 mb-10 bg-grey-800">
          <img src={note.image} alt={note.imageAlt} className="w-full h-full object-cover" />
        </div>

        <div className="bg-white rounded-3xl p-7 md:p-12 space-y-6 text-base md:text-lg leading-relaxed text-grey-900/90">
          <p className="font-medium text-xl text-grey-900">{note.excerpt}</p>
          {note.body.map((para, i) => (
            <p key={i}>{para}</p>
          ))}

          {note.codeSnippet && (
            <div className="rounded-2xl bg-grey-900 text-white p-5 md:p-6 overflow-x-auto">
              <div className="flex items-center justify-between text-xs text-mint font-medium mb-3">
                <span>{note.codeSnippet.title}</span>
                <span className="uppercase">{note.codeSnippet.language}</span>
              </div>
              <pre className="text-xs md:text-sm font-mono leading-relaxed text-white/90">
                <code>{note.codeSnippet.code}</code>
              </pre>
            </div>
          )}
        </div>

        <div className="mt-10 bg-grey-900 text-white rounded-3xl p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-medium tracking-tight">Tertarik berdiskusi teknis?</h2>
            <p className="text-white/70 text-sm">
              Ikuti Study Group atau kontribusi langsung di repositori GitHub ComicsLab222.
            </p>
          </div>
          <MorphButton label="Gabung COMICS LAB" to="/join-us" variant="mint" />
        </div>
      </article>
    );
  }

  const filteredNotes = LAB_NOTES.filter((n) =>
    selectedCat === 'All' ? true : n.category === selectedCat
  );

  return (
    <div className="pt-28 lg:pt-36 pb-16 px-4 md:px-7">
      <div className="border-b border-grey-200 pb-8 mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <span className="inline-flex px-3.5 py-1 rounded-full bg-mint text-grey-900 text-xs font-semibold mb-4">
            Engineering &amp; Research Log
          </span>
          <h1 className="text-5xl md:text-7xl xl:text-8xl font-primary font-medium tracking-tight leading-[0.94]">
            Lab Notes
          </h1>
        </div>

        <div className="flex flex-wrap gap-2">
          {NOTE_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCat(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium tracking-tight transition-colors ${
                selectedCat === cat
                  ? 'bg-grey-900 text-white'
                  : 'bg-white text-grey-900 hover:bg-mint'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
        {filteredNotes.map((note) => (
          <Link
            key={note.slug}
            to={`/lab-notes/${note.slug}`}
            onMouseEnter={() => setCircleCursor(true)}
            onMouseLeave={() => setCircleCursor(false)}
            className="group flex flex-col gap-4"
          >
            <div className="rounded-3xl overflow-hidden aspect-square bg-grey-800 relative circle-mask-container">
              <span className="absolute top-3.5 left-3.5 z-20 px-3 py-1 rounded-full bg-black/45 backdrop-blur-md text-white text-xs font-medium border border-white/15">
                {note.category}
              </span>
              <div className="absolute inset-0 z-10 pointer-events-none">
                <div className="w-full h-full blur-md scale-115 circle-mask">
                  <img src={note.image} alt="" aria-hidden="true" className="w-full h-full object-cover" />
                </div>
              </div>
              <img
                src={note.image}
                alt={note.imageAlt}
                className="w-full h-full object-cover transition-transform duration-700 ease-rise group-hover:scale-105"
              />
            </div>
            <div className="flex items-center flex-wrap gap-2">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white text-xs font-medium text-grey-300">
                <img
                  src={note.authorAvatar}
                  alt={note.author}
                  className="w-4 h-4 rounded-full object-cover bg-grey-800"
                />
                {note.author}
              </span>
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white text-xs font-medium text-grey-300">
                <Timer className="w-3 h-3" /> {note.readTime}
              </span>
            </div>
            <h2 className="text-2xl font-medium tracking-tight leading-tight text-grey-900">
              {note.title}
            </h2>
            <p className="text-sm text-grey-300 leading-relaxed">{note.excerpt}</p>
          </Link>
        ))}
      </div>
    </div>
  );
};
