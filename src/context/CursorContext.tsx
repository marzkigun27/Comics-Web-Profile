import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

type CursorMode = 'none' | 'circle' | 'pill';

interface CursorState {
  mode: CursorMode;
  label?: string;
}

interface CursorContextValue {
  setCircleCursor: (active: boolean) => void;
  setPillCursor: (active: boolean, label?: string) => void;
  resetCursor: () => void;
}

const CursorContext = createContext<CursorContextValue>({
  setCircleCursor: () => {},
  setPillCursor: () => {},
  resetCursor: () => {},
});

export const useCursor = () => useContext(CursorContext);

export const CursorProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cursor, setCursor] = useState<CursorState>({ mode: 'none' });
  const circleRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (circleRef.current) {
        const w = circleRef.current.offsetWidth || 112;
        const h = circleRef.current.offsetHeight || 112;
        circleRef.current.style.transform = `translate3d(${e.clientX - w / 2}px, ${e.clientY - h / 2}px, 0)`;
      }
      if (pillRef.current) {
        const w = pillRef.current.offsetWidth || 180;
        const h = pillRef.current.offsetHeight || 44;
        pillRef.current.style.transform = `translate3d(${e.clientX - w / 2}px, ${e.clientY - h / 2}px, 0)`;
      }
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  useEffect(() => {
    if (cursor.mode !== 'none') {
      document.documentElement.classList.add('hide-cursor');
    } else {
      document.documentElement.classList.remove('hide-cursor');
    }
    return () => document.documentElement.classList.remove('hide-cursor');
  }, [cursor.mode]);

  const setCircleCursor = (active: boolean) => {
    setCursor(active ? { mode: 'circle' } : { mode: 'none' });
  };

  const setPillCursor = (active: boolean, label = 'Gabung COMICS LAB') => {
    setCursor(active ? { mode: 'pill', label } : { mode: 'none' });
  };

  const resetCursor = () => setCursor({ mode: 'none' });

  return (
    <CursorContext.Provider value={{ setCircleCursor, setPillCursor, resetCursor }}>
      {children}

      {/* Circular Mint Cursor for Active Works & Lab Notes Cards */}
      <div
        ref={circleRef}
        className="pointer-events-none fixed top-0 left-0 z-[90] hidden lg:block will-change-transform"
        style={{ transform: 'translate3d(-200px, -200px, 0)' }}
      >
        <div
          className={`flex items-center justify-center rounded-full bg-mint text-grey-900 w-24 h-24 lg:w-28 lg:h-28 shadow-lg transition-transform duration-300 ease-rise ${
            cursor.mode === 'circle' ? 'scale-100 opacity-100' : 'scale-0 opacity-0'
          }`}
        >
          <ArrowUpRight className="w-9 h-9 stroke-[1.75]" />
        </div>
      </div>

      {/* Floating Mint Pill Cursor for Kinetic Marquee */}
      <div
        ref={pillRef}
        className="pointer-events-none fixed top-0 left-0 z-[90] hidden lg:block will-change-transform"
        style={{ transform: 'translate3d(-300px, -300px, 0)' }}
      >
        <div
          className={`inline-flex items-center gap-2 rounded-3xl bg-mint text-grey-900 px-5 py-2.5 text-base font-medium tracking-tightish shadow-lg transition-transform duration-300 ease-rise whitespace-nowrap ${
            cursor.mode === 'pill' ? 'scale-100 opacity-100' : 'scale-0 opacity-0'
          }`}
        >
          <span>{cursor.label || 'Gabung COMICS LAB'}</span>
          <ArrowUpRight className="w-4 h-4 stroke-[2]" />
        </div>
      </div>
    </CursorContext.Provider>
  );
};
