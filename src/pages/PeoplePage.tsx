import React, { useState } from 'react';
import { ArrowUpRight, GitBranch, GraduationCap, User } from 'lucide-react';
import { LAB_CONFIG, PEOPLE_DATA, RoleBadge } from '../data/siteData';
import { MorphButton } from '../components/MorphButton';

const ROLE_FILTERS: Array<'All' | RoleBadge> = [
  'All',
  'Quantum Research',
  'SysAdmin',
  'WebDev',
  'Practicum TA',
];

const PersonPhoto: React.FC<{
  photo?: string;
  name: string;
  variant?: 'dark' | 'light';
  showLabel?: boolean;
  className?: string;
}> = ({ photo, name, variant = 'light', showLabel = false, className = '' }) => {
  if (photo) {
    return (
      <div className={`overflow-hidden bg-grey-800 ${className}`}>
        <img src={photo} alt={name} className="w-full h-full object-cover" />
      </div>
    );
  }

  return (
    <div
      aria-label={`Placeholder foto ${name}`}
      className={`flex flex-col items-center justify-center gap-1.5 border ${
        variant === 'dark'
          ? 'bg-grey-400/70 border-white/10 text-mint/80'
          : 'bg-gradient-to-br from-grey-100 to-mint/20 border-grey-200/70 text-grey-300'
      } ${className}`}
    >
      <User className={showLabel ? 'w-10 h-10 stroke-[1.5]' : 'w-6 h-6 stroke-[1.6]'} />
      {showLabel && (
        <span className="text-[11px] font-medium tracking-tight opacity-75">Foto Profil</span>
      )}
    </div>
  );
};

export const PeoplePage: React.FC = () => {
  const [roleFilter, setRoleFilter] = useState<'All' | RoleBadge>('All');

  const filteredMembers = PEOPLE_DATA.members.filter((m) =>
    roleFilter === 'All' ? true : m.badges.includes(roleFilter)
  );

  return (
    <div className="pt-28 lg:pt-36 pb-16 px-4 md:px-7 space-y-14">
      {/* Header */}
      <div className="border-b border-grey-200 pb-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-5xl md:text-7xl xl:text-8xl font-primary font-medium tracking-tight leading-[0.94]">
            People of COMICS LAB
          </h1>
        </div>
        <p className="text-grey-300 max-w-md text-base md:text-lg leading-snug">
          Digerakkan oleh mahasiswa S1 {LAB_CONFIG.affiliation} bersama dosen pembina dan
          pendampingan riset dari peneliti BRIN (Bidang Kuantum &amp; Komputasi).
        </p>
      </div>

      {/* 1. Research Advisors & Mentors */}
      <section>
        <div className="mb-6">
          <h2 className="text-3xl md:text-4xl font-medium tracking-tight mb-2">
            Research Advisors &amp; Mentors
          </h2>
          <p className="text-sm text-grey-300">
            Pendampingan ilmiah dan pembinaan akademik oleh peneliti BRIN serta dosen Teknik Fisika
            Telkom University.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PEOPLE_DATA.advisors.map((adv) => (
            <div
              key={adv.id}
              className="bg-grey-900 text-white rounded-3xl p-7 md:p-9 flex flex-col justify-between gap-6"
            >
              <div>
                <div className="flex flex-wrap gap-2 mb-5">
                  {adv.badges.map((b) => (
                    <span
                      key={b}
                      className="px-3 py-1 rounded-full bg-mint text-grey-900 text-xs font-semibold"
                    >
                      {b}
                    </span>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center gap-5 mb-4">
                  <PersonPhoto
                    photo={adv.photo}
                    name={adv.name}
                    variant="dark"
                    showLabel
                    className="w-24 h-24 md:w-28 md:h-28 rounded-2xl shrink-0"
                  />
                  <div>
                    <h3 className="text-2xl md:text-3xl font-medium tracking-tight mb-1">
                      {adv.name}
                    </h3>
                    <div className="text-sm text-mint font-medium mb-1">{adv.title}</div>
                    <div className="text-xs text-white/65">{adv.affiliation}</div>
                  </div>
                </div>

                <p className="text-sm text-white/80 leading-relaxed">{adv.focus}</p>
              </div>

              <div className="flex flex-wrap gap-2 pt-2 border-t border-white/10">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-grey-400 text-white/85 text-xs font-medium">
                  <GraduationCap className="w-3.5 h-3.5 text-mint" />
                  <span>Google Scholar: {adv.scholarUrl}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-grey-400 text-white/85 text-xs font-medium">
                  <span>ORCID: {adv.orcidUrl}</span>
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Core Maintainers & Lab Leads */}
      <section>
        <div className="mb-6">
          <h2 className="text-3xl md:text-4xl font-medium tracking-tight mb-2">
            Core Maintainers &amp; Lab Leads
          </h2>
          <p className="text-sm text-grey-300">
            Koordinator dan penanggung jawab teknis mahasiswa S1 lintas tiga pilar utama.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {PEOPLE_DATA.coreMaintainers.map((lead) => (
            <div
              key={lead.id}
              className="bg-white rounded-3xl p-6 flex flex-col justify-between gap-5"
            >
              <div>
                <PersonPhoto
                  photo={lead.photo}
                  name={lead.name}
                  variant="light"
                  showLabel
                  className="w-full aspect-square rounded-2xl mb-4"
                />
                <div className="text-xs font-semibold uppercase tracking-wider text-grey-300 mb-2">
                  {lead.pillar}
                </div>
                <h3 className="text-xl font-medium tracking-tight mb-1">{lead.name}</h3>
                <p className="text-sm text-grey-300 leading-snug mb-4">{lead.roleTitle}</p>
                <div className="flex flex-wrap gap-1.5">
                  {lead.badges.map((badge) => (
                    <span
                      key={badge}
                      className="px-2.5 py-1 rounded-full bg-grey-100 text-grey-900 text-[11px] font-medium"
                    >
                      {badge}
                    </span>
                  ))}
                </div>
              </div>

              <a
                href={lead.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-grey-900 hover:underline pt-3 border-t border-grey-150"
              >
                <GitBranch className="w-3.5 h-3.5" />
                <span>GitHub Profile</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Research Members & Practicum Assistants (Filterable) */}
      <section>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <h2 className="text-3xl md:text-4xl font-medium tracking-tight mb-2">
              Research Members &amp; Practicum Assistants
            </h2>
            <p className="text-sm text-grey-300">
              Filter berdasarkan peran teknis—anggota yang berperan ganda ditandai dengan multi-badge.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {ROLE_FILTERS.map((rf) => (
              <button
                key={rf}
                type="button"
                onClick={() => setRoleFilter(rf)}
                className={`px-3.5 py-1.5 rounded-full text-xs md:text-sm font-medium transition-colors ${
                  roleFilter === rf
                    ? 'bg-grey-900 text-white'
                    : 'bg-white text-grey-900 hover:bg-mint'
                }`}
              >
                {rf}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredMembers.map((member) => (
            <div
              key={member.id}
              className="bg-white rounded-3xl p-6 flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-medium text-grey-300">{member.pillar}</span>
                  <span className="text-xs font-medium text-grey-300">{member.cohort}</span>
                </div>
                <div className="flex items-center gap-4 mb-4">
                  <PersonPhoto
                    photo={member.photo}
                    name={member.name}
                    variant="light"
                    className="w-16 h-16 rounded-2xl shrink-0"
                  />
                  <div>
                    <h3 className="text-xl font-medium tracking-tight mb-0.5">{member.name}</h3>
                    <p className="text-sm text-grey-300 leading-snug">{member.roleTitle}</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {member.badges.map((badge) => (
                  <span
                    key={badge}
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      badge === 'Quantum Research'
                        ? 'bg-mint text-grey-900'
                        : 'bg-grey-100 text-grey-900'
                    }`}
                  >
                    {badge}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="flex justify-center pt-4">
        <MorphButton label="Gabung Tim COMICS LAB" to="/join-us" variant="dark" />
      </div>
    </div>
  );
};
