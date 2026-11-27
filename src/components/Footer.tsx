import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Check } from 'lucide-react';
import { LAB_CONFIG } from '../data/siteData';
import { ComicsLabLogo } from './BrandSvgs';

const FOOTER_COL_1 = [
  { label: 'Research', to: '/research' },
  { label: 'Works', to: '/works' },
  { label: 'Academics', to: '/academics' },
  { label: 'Lab Notes', to: '/lab-notes' },
  { label: 'People', to: '/people' },
];

const FOOTER_COL_2 = [
  { label: 'Quantum & Materials', to: '/research/quantum-materials' },
  { label: 'Compute Infra', to: '/research/compute-infrastructure' },
  { label: 'Web & DevOps', to: '/research/web-devops' },
  { label: 'Join Us', to: '/join-us' },
];

const FOOTER_COL_3 = [
  { label: 'GitHub ComicsLab222', href: LAB_CONFIG.githubUrl },
  { label: 'Portal LMS Praktikum', href: LAB_CONFIG.lmsUrl },
  { label: 'Portal IoT MQTT', href: LAB_CONFIG.iotUrl },
  { label: LAB_CONFIG.email, href: `mailto:${LAB_CONFIG.email}` },
];

const UTILITY_PILLS = [
  { label: 'GitHub', href: LAB_CONFIG.githubUrl },
  { label: 'LMS', href: LAB_CONFIG.lmsUrl },
  { label: 'IoT MQTT', href: LAB_CONFIG.iotUrl },
  { label: 'Email', href: `mailto:${LAB_CONFIG.email}` },
];

const RollingInternalLink: React.FC<{ label: string; to: string }> = ({ label, to }) => (
  <Link
    to={to}
    className="group inline-flex text-white font-medium tracking-tight leading-tight text-lg lg:text-xl hover:text-mint transition-colors duration-300"
  >
    <div className="relative overflow-hidden h-[1.3em]">
      <div className="transition-transform duration-500 ease-rise group-hover:-translate-y-full">
        {label}
      </div>
      <div className="transition-transform duration-500 ease-rise absolute inset-0 translate-y-full group-hover:translate-y-0">
        {label}
      </div>
    </div>
  </Link>
);

const RollingExternalLink: React.FC<{ label: string; href: string }> = ({ label, href }) => (
  <a
    href={href}
    target={href.startsWith('mailto:') ? undefined : '_blank'}
    rel={href.startsWith('mailto:') ? undefined : 'noreferrer'}
    className="group inline-flex text-white font-medium tracking-tight leading-tight text-lg lg:text-xl hover:text-mint transition-colors duration-300"
  >
    <div className="relative overflow-hidden h-[1.3em]">
      <div className="transition-transform duration-500 ease-rise group-hover:-translate-y-full flex items-center gap-1">
        <span>{label}</span>
        <ArrowUpRight className="w-4 h-4 opacity-70" />
      </div>
      <div className="transition-transform duration-500 ease-rise absolute inset-0 translate-y-full group-hover:translate-y-0 flex items-center gap-1">
        <span>{label}</span>
        <ArrowUpRight className="w-4 h-4 opacity-70" />
      </div>
    </div>
  </a>
);

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="w-full py-0" id="footer">
      <div className="p-2 relative">
        <div className="w-full bg-grey-900 rounded-3xl pt-12 pb-6 lg:py-12 px-5 md:px-8 xl:px-10">
          <div className="grid grid-cols-12 gap-x-5 gap-y-10">
            {/* Left Newsletter + Utility Pills */}
            <div className="col-span-12 lg:col-span-4 flex flex-col items-start gap-y-5">
              <h2 className="text-white text-2xl xl:text-3xl font-primary font-medium tracking-tight leading-none">
                Ikuti Lab Notes &amp; rilis COMICS LAB
              </h2>

              <form onSubmit={handleSubscribe} className="w-full relative">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (subscribed) setSubscribed(false);
                  }}
                  placeholder={
                    subscribed ? 'Terima kasih — email kamu tercatat!' : 'Alamat Email Kamu'
                  }
                  className="appearance-none transition bg-grey-400 rounded-full w-full text-white font-medium tracking-tight leading-none text-base lg:text-lg px-5 py-4 pr-16 lg:px-6 lg:py-5 placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-mint/40"
                />
                <div className="absolute top-1/2 -translate-y-1/2 right-2">
                  <button
                    type="submit"
                    aria-label="Berlangganan pembaruan Lab Notes"
                    className="w-10 h-10 lg:w-12 lg:h-12 bg-mint text-grey-900 rounded-full flex items-center justify-center cursor-pointer transition-all duration-500 ease-rise hover:bg-white hover:rotate-90"
                  >
                    {subscribed ? (
                      <Check className="w-5 h-5 stroke-[2.2]" />
                    ) : (
                      <ArrowUpRight className="w-5 h-5 stroke-[2]" />
                    )}
                  </button>
                </div>
              </form>

              {/* Morphing White Utility Pill Badges */}
              <div className="flex gap-1.5 flex-wrap">
                {UTILITY_PILLS.map((pill) => (
                  <a
                    key={pill.label}
                    href={pill.href}
                    target={pill.href.startsWith('mailto:') ? undefined : '_blank'}
                    rel={pill.href.startsWith('mailto:') ? undefined : 'noreferrer'}
                    className="inline-flex items-center gap-x-2 rounded-xl text-xs font-semibold px-2.5 py-1.5 transition-[border-radius,background-color] duration-400 ease-rise hover:rounded-sm bg-white text-grey-900 hover:bg-mint"
                  >
                    <span>{pill.label}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 stroke-[2]" />
                  </a>
                ))}
              </div>
            </div>

            {/* Right 3 Navigation Columns with Left Vertical Border */}
            <div className="col-span-12 lg:col-span-7 lg:col-start-6 flex flex-wrap justify-between gap-y-8">
              <div className="flex flex-col items-start gap-y-2 border-l border-white/20 pl-3.5 w-1/2 md:w-auto">
                {FOOTER_COL_1.map((item) => (
                  <RollingInternalLink key={item.label} label={item.label} to={item.to} />
                ))}
              </div>
              <div className="flex flex-col items-start gap-y-2 border-l border-white/20 pl-3.5 w-1/2 md:w-auto">
                {FOOTER_COL_2.map((item) => (
                  <RollingInternalLink key={item.label} label={item.label} to={item.to} />
                ))}
              </div>
              <div className="flex flex-col items-start gap-y-2 border-l border-white/20 pl-3.5 w-full md:w-auto">
                {FOOTER_COL_3.map((item) => (
                  <RollingExternalLink key={item.label} label={item.label} href={item.href} />
                ))}
              </div>
            </div>

            {/* Giant Full-Width COMICS Wordmark */}
            <div className="col-span-12 mt-6 lg:mt-20">
              <ComicsLabLogo variant="light" className="w-full h-auto object-contain" />
            </div>

            {/* Bottom Affiliation & Location Bar */}
            <div className="col-span-12 flex flex-col md:flex-row justify-between items-start md:items-center gap-y-3 pt-4 border-t border-white/10">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-white/80 font-light leading-tight text-[11px] md:text-xs">
                <span>© 2026 {LAB_CONFIG.name}</span>
                <span className="w-1 h-1 rounded-full bg-white/70 inline-block" />
                <span>{LAB_CONFIG.affiliation}</span>
                <span className="w-1 h-1 rounded-full bg-white/70 inline-block" />
                <span>{LAB_CONFIG.roomLocation}</span>
              </div>
              <div className="text-white/75 font-light text-[11px] md:text-xs">
                <span>{LAB_CONFIG.mentorshipNote}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
