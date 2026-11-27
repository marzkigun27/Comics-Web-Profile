import React, { useEffect, useRef } from 'react';

export const DynamicBackground: React.FC = () => {
  const parallaxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (media.matches) return;

    let rafId = 0;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      targetX = (e.clientX / window.innerWidth - 0.5) * 44;
      targetY = (e.clientY / window.innerHeight - 0.5) * 32;
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.04;
      currentY += (targetY - currentY) * 0.04;
      if (parallaxRef.current) {
        parallaxRef.current.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 pointer-events-none overflow-hidden"
    >
      {/* Animated Soft White & Light-Blue Gradient Base */}
      <div className="absolute inset-0 bg-comics-gradient" />

      {/* Subtle Mouse-Parallax Container for Drifting Ambient Light Orbs */}
      <div ref={parallaxRef} className="absolute inset-0 will-change-transform">
        {/* Bright Sky-Blue Orb Top-Right */}
        <div
          className="absolute -top-[18%] -right-[10%] w-[58vw] h-[58vw] min-w-[420px] min-h-[420px] rounded-full blur-[110px] opacity-75 animate-ambient-a"
          style={{
            background:
              'radial-gradient(circle at 40% 40%, rgba(118, 190, 255, 0.72) 0%, rgba(59, 141, 248, 0.28) 52%, rgba(255, 255, 255, 0) 75%)',
          }}
        />

        {/* Luminous Pure White & Ice-Blue Orb Mid-Left */}
        <div
          className="absolute top-[24%] -left-[14%] w-[54vw] h-[54vw] min-w-[380px] min-h-[380px] rounded-full blur-[120px] opacity-85 animate-ambient-b"
          style={{
            background:
              'radial-gradient(circle at 50% 50%, rgba(255, 255, 255, 0.95) 0%, rgba(181, 220, 255, 0.55) 48%, rgba(255, 255, 255, 0) 76%)',
          }}
        />

        {/* Vivid Azure & Sky-Blue Orb Lower-Center */}
        <div
          className="absolute -bottom-[20%] left-[22%] w-[62vw] h-[52vw] min-w-[420px] min-h-[360px] rounded-full blur-[130px] opacity-70 animate-ambient-c"
          style={{
            background:
              'radial-gradient(circle at 50% 50%, rgba(118, 190, 255, 0.65) 0%, rgba(43, 127, 255, 0.22) 45%, rgba(255, 255, 255, 0) 75%)',
          }}
        />
      </div>
    </div>
  );
};
