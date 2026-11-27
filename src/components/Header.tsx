import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { LAB_CONFIG, NAV_ITEMS, NavItem } from '../data/siteData';
import { ComicsLabLogo } from './BrandSvgs';
import { MorphButton } from './MorphButton';

export const Header: React.FC = () => {
  const location = useLocation();
  const isHome = location.pathname === '/';

  const [mobileMenu, setMobileMenu] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState<string | null>(null);
  const [activeMegaId, setActiveMegaId] = useState<string | null>(null);
  const [activePreviewId, setActivePreviewId] = useState<string | null>(null);

  const [scrolled, setScrolled] = useState(false);
  const [hideHeader, setHideHeader] = useState(false);
  const lastScrollY = useRef(0);

  const navContainerRef = useRef<HTMLDivElement>(null);
  const [hoverPill, setHoverPill] = useState<{ left: number; width: number; visible: boolean }>({
    left: 0,
    width: 0,
    visible: false,
  });

  useEffect(() => {
    setActiveMegaId(null);
    setMobileMenu(false);
    setHoverPill((p) => ({ ...p, visible: false }));
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (mobileMenu) {
      document.body.classList.add('overflow-hidden');
    } else {
      document.body.classList.remove('overflow-hidden');
    }
    return () => document.body.classList.remove('overflow-hidden');
  }, [mobileMenu]);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const goingDown = y > lastScrollY.current;

      setScrolled(y > 100);
      setHideHeader(goingDown && y > 140 && !activeMegaId);

      if (y > 20 && activeMegaId) {
        setActiveMegaId(null);
        setHoverPill((p) => ({ ...p, visible: false }));
      }
      lastScrollY.current = y;
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveMegaId(null);
        setMobileMenu(false);
        setHoverPill((p) => ({ ...p, visible: false }));
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeMegaId]);

  const handleLinkEnter = (e: React.MouseEvent<HTMLAnchorElement>, item: NavItem) => {
    const container = navContainerRef.current;
    if (container) {
      const containerRect = container.getBoundingClientRect();
      const targetRect = e.currentTarget.getBoundingClientRect();
      setHoverPill({
        left: targetRect.left - containerRect.left,
        width: targetRect.width,
        visible: true,
      });
    }
    if (item.items && item.items.length > 0) {
      setActiveMegaId(item.id);
      setActivePreviewId(item.items[0].id);
    } else {
      setActiveMegaId(null);
    }
  };

  const closeMega = () => {
    setActiveMegaId(null);
    setHoverPill((p) => ({ ...p, visible: false }));
  };

  const activeMegaItem = NAV_ITEMS.find((i) => i.id === activeMegaId);
  const useLightText = isHome && !scrolled && !activeMegaId;

  return (
    <>
      {/* Backdrop blur overlay for active Mega Menu */}
      <div
        onClick={closeMega}
        onMouseEnter={closeMega}
        className={`fixed inset-0 z-40 transition-all duration-400 ${
          activeMegaId
            ? 'pointer-events-auto backdrop-blur-lg bg-black/15 opacity-100'
            : 'pointer-events-none opacity-0'
        }`}
      />

      {/* Sticky Floating Navigation Header */}
      <header
        className={`w-full fixed top-0 left-0 z-50 transition-transform duration-700 ease-rise px-2.5 lg:px-4 ${
          hideHeader ? '-translate-y-[150%]' : 'translate-y-0'
        }`}
      >
        <div className="w-full relative translate-y-2.5">
          <div
            className={`w-full flex items-center justify-between p-2 transition-all duration-500 ease-rise lg:rounded-full ${
              scrolled || !isHome || activeMegaId
                ? 'bg-white/75 backdrop-blur-xl shadow-sm border border-black/5'
                : 'bg-transparent'
            }`}
          >
            {/* Brand Wordmark */}
            <Link
              to="/"
              onClick={closeMega}
              className="flex w-36 md:w-44 ml-2.5 shrink-0"
              aria-label="Beranda COMICS LAB"
            >
              <ComicsLabLogo
                variant={useLightText ? 'light' : 'blue'}
                className="w-full h-auto object-contain"
              />
            </Link>

            {/* Desktop Nav Links with Sliding Hover Pill */}
            <nav
              ref={navContainerRef}
              onMouseLeave={() => {
                if (!activeMegaId) {
                  setHoverPill((p) => ({ ...p, visible: false }));
                }
              }}
              className="relative hidden lg:inline-flex items-center"
            >
              <div
                className={`bg-grey-50 z-0 h-full rounded-full absolute top-0 pointer-events-none transition-all duration-300 ease-rise ${
                  hoverPill.visible || activeMegaId ? 'opacity-100' : 'opacity-0'
                }`}
                style={{
                  left: `${hoverPill.left}px`,
                  width: `${hoverPill.width}px`,
                }}
              />
              {NAV_ITEMS.map((item) => {
                const isActiveMega = activeMegaId === item.id;
                return (
                  <div key={item.id} className="z-10 relative">
                    <Link
                      to={item.to}
                      onMouseEnter={(e) => handleLinkEnter(e, item)}
                      onClick={closeMega}
                      className={`group inline-flex items-center tracking-tight leading-tight py-1.5 px-4 font-medium relative transition-colors duration-300 ${
                        useLightText && !isActiveMega
                          ? 'text-white hover:text-grey-900'
                          : 'text-grey-900'
                      }`}
                    >
                      <span>{item.label}</span>
                      {item.items && <span className="ml-1 opacity-80">+</span>}
                      {item.badge && (
                        <span className="inline-flex lining-nums pointer-events-none absolute -top-1.5 right-0.5 rounded-full px-1.5 py-0.5 text-[10px] font-semibold transition-transform duration-300 ease-rise group-hover:-translate-y-1 bg-mint text-grey-900">
                          {item.badge}
                        </span>
                      )}
                    </Link>
                  </div>
                );
              })}
            </nav>

            {/* Right Secondary Portal Link + Primary Join Us CTA & Mobile Trigger */}
            <div className="inline-flex items-center gap-x-3">
              <a
                href={LAB_CONFIG.lmsUrl}
                target="_blank"
                rel="noreferrer"
                className={`hidden xl:inline-flex items-center gap-1 text-sm font-medium tracking-tight transition-colors duration-300 ${
                  useLightText
                    ? 'text-white/85 hover:text-mint'
                    : 'text-grey-300 hover:text-grey-900'
                }`}
              >
                <span>Practicum Portal</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>

              <div className="hidden lg:inline-flex">
                <MorphButton
                  label="Join Us"
                  to="/join-us"
                  variant={useLightText ? 'white' : 'dark'}
                />
              </div>

              {/* Mobile Hamburger */}
              <button
                type="button"
                aria-label="Buka menu navigasi"
                onClick={() => setMobileMenu((v) => !v)}
                className="inline-flex lg:hidden items-center justify-center w-11 h-9 rounded-full"
              >
                <div className="flex w-5 h-2.5 flex-col justify-between">
                  <span
                    className={`w-full h-0.5 rounded-full transition-transform duration-500 ${
                      useLightText ? 'bg-white' : 'bg-grey-900'
                    } ${mobileMenu ? 'rotate-45 translate-y-1' : ''}`}
                  />
                  <span
                    className={`w-full h-0.5 rounded-full transition-transform duration-500 ${
                      useLightText ? 'bg-white' : 'bg-grey-900'
                    } ${mobileMenu ? '-rotate-45 -translate-y-1' : ''}`}
                  />
                </div>
              </button>
            </div>
          </div>

          {/* Floating Rounded-3xl Mega Menu Panel */}
          {activeMegaItem && activeMegaItem.items && (
            <div
              onMouseLeave={closeMega}
              className="hidden lg:flex justify-center pt-3 pointer-events-none"
            >
              <div className="pointer-events-auto bg-white rounded-3xl flex shrink-0 shadow-2xl border border-black/5 overflow-hidden">
                <div className="flex-1 inline-flex items-center justify-center px-10 py-8">
                  <div className="grid gap-x-12 gap-y-1 grid-cols-1">
                    {activeMegaItem.sectionLabel && (
                      <div className="col-span-full mb-2 text-grey-300 text-sm font-medium tracking-tight">
                        {activeMegaItem.sectionLabel}
                      </div>
                    )}
                    {activeMegaItem.items.map((sub) =>
                      sub.external ? (
                        <a
                          key={sub.id}
                          href={sub.to}
                          target="_blank"
                          rel="noreferrer"
                          onMouseEnter={() => setActivePreviewId(sub.id)}
                          onClick={closeMega}
                          className="group inline-flex items-center gap-1.5 tracking-tight leading-tight font-medium relative text-lg xl:text-xl py-1 text-grey-900"
                        >
                          <div className="relative overflow-hidden h-[1.3em]">
                            <div className="transition-transform duration-400 ease-rise group-hover:-translate-y-full flex items-center gap-1.5">
                              <span>{sub.label}</span>
                              <ArrowUpRight className="w-4 h-4" />
                            </div>
                            <div className="transition-transform duration-400 ease-rise absolute inset-0 translate-y-full group-hover:translate-y-0 flex items-center gap-1.5">
                              <span>{sub.label}</span>
                              <ArrowUpRight className="w-4 h-4" />
                            </div>
                          </div>
                        </a>
                      ) : (
                        <Link
                          key={sub.id}
                          to={sub.to}
                          onMouseEnter={() => setActivePreviewId(sub.id)}
                          onClick={closeMega}
                          className="group inline-flex tracking-tight leading-tight font-medium relative text-lg xl:text-xl py-1 text-grey-900"
                        >
                          <div className="relative overflow-hidden h-[1.3em]">
                            <div className="transition-transform duration-400 ease-rise group-hover:-translate-y-full">
                              {sub.label}
                            </div>
                            <div className="transition-transform duration-400 ease-rise absolute inset-0 translate-y-full group-hover:translate-y-0">
                              {sub.label}
                            </div>
                          </div>
                        </Link>
                      )
                    )}
                  </div>
                </div>

                {/* Live Crossfading Square Image Preview */}
                <div className="shrink-0 relative p-3 w-72 xl:w-80">
                  {activeMegaItem.cta && (
                    <div className="absolute bottom-5 left-5 right-5 z-20">
                      <MorphButton
                        label={activeMegaItem.cta.label}
                        to={activeMegaItem.cta.to}
                        variant="dark"
                        onClick={closeMega}
                        className="w-full"
                      />
                    </div>
                  )}
                  <div className="relative rounded-2xl overflow-hidden bg-grey-900 aspect-square w-full">
                    {activeMegaItem.items.map((sub) => {
                      const isShowing = (activePreviewId || activeMegaItem.items?.[0]?.id) === sub.id;
                      return (
                        <img
                          key={sub.id}
                          src={sub.image}
                          alt={sub.label}
                          className={`absolute inset-0 w-full h-full object-cover transition-all duration-500 ease-rise ${
                            isShowing ? 'opacity-100 scale-100 blur-0' : 'opacity-0 scale-105 blur-md'
                          }`}
                        />
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Fullscreen Mobile Drawer */}
      <div
        className={`fixed inset-0 z-[70] p-2 backdrop-blur-sm transition-all duration-500 lg:hidden ${
          mobileMenu ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="w-full h-full bg-grey-900/95 rounded-3xl px-5 py-4 flex flex-col justify-between overflow-y-auto">
          <div className="flex flex-col gap-y-6">
            <div className="flex items-center justify-between">
              <Link to="/" onClick={() => setMobileMenu(false)} className="w-36 shrink-0">
                <ComicsLabLogo variant="light" className="w-full h-auto object-contain" />
              </Link>
              <button
                type="button"
                aria-label="Tutup menu"
                onClick={() => setMobileMenu(false)}
                className="w-10 h-10 flex items-center justify-center text-white"
              >
                <div className="relative w-5 h-5">
                  <span className="absolute top-1/2 left-0 w-full h-0.5 bg-white rotate-45" />
                  <span className="absolute top-1/2 left-0 w-full h-0.5 bg-white -rotate-45" />
                </div>
              </button>
            </div>

            <div className="flex flex-col">
              {NAV_ITEMS.map((item) => {
                const isOpen = mobileAccordion === item.id;
                return (
                  <div
                    key={item.id}
                    className="w-full border-b border-white/20 py-3.5 first:border-t"
                  >
                    <div className="flex items-center justify-between">
                      <Link
                        to={item.to}
                        onClick={() => setMobileMenu(false)}
                        className="text-white text-3xl tracking-tight font-medium leading-none flex items-center gap-2"
                      >
                        {item.label}
                        {item.badge && (
                          <span className="text-xs px-2 py-0.5 rounded-full bg-mint text-grey-900 font-semibold">
                            {item.badge}
                          </span>
                        )}
                      </Link>
                      {item.items && (
                        <button
                          type="button"
                          aria-label={`Buka submenu ${item.label}`}
                          onClick={() => setMobileAccordion(isOpen ? null : item.id)}
                          className={`w-7 h-7 rounded-full flex items-center justify-center text-white border border-white/25 transition-transform duration-300 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        >
                          <ChevronDown className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                    {item.items && isOpen && (
                      <div className="grid gap-y-2 pt-4 pb-1 pl-1">
                        {item.items.map((sub) =>
                          sub.external ? (
                            <a
                              key={sub.id}
                              href={sub.to}
                              target="_blank"
                              rel="noreferrer"
                              onClick={() => setMobileMenu(false)}
                              className="text-white/80 hover:text-mint text-lg font-medium tracking-tight inline-flex items-center gap-1.5"
                            >
                              <span>{sub.label}</span>
                              <ArrowUpRight className="w-4 h-4" />
                            </a>
                          ) : (
                            <Link
                              key={sub.id}
                              to={sub.to}
                              onClick={() => setMobileMenu(false)}
                              className="text-white/80 hover:text-mint text-lg font-medium tracking-tight"
                            >
                              {sub.label}
                            </Link>
                          )
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="pt-6 space-y-3">
            <a
              href={LAB_CONFIG.lmsUrl}
              target="_blank"
              rel="noreferrer"
              className="w-full inline-flex justify-center items-center gap-2 py-2.5 px-5 rounded-3xl border border-white/20 text-white text-sm font-medium"
            >
              <span>Practicum Portal (LMS)</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <MorphButton
              label="Join Us"
              to="/join-us"
              variant="mint"
              onClick={() => setMobileMenu(false)}
              className="w-full"
            />
          </div>
        </div>
      </div>
    </>
  );
};
