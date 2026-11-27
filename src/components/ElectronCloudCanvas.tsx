import React, { useEffect, useRef } from 'react';

interface ElectronCloudCanvasProps {
  containerRef: React.RefObject<HTMLDivElement>;
}

interface ElectronParticle {
  // Parametric 3D orbital coordinates & shell properties
  shell: number; // 0 = 1s dense core, 1 = 2p tilted lobes, 2 = 3d outer cloud
  baseRadius: number;
  theta: number;
  phi: number;
  speedTheta: number;
  speedPhi: number;
  tiltX: number;
  tiltY: number;
  size: number;
  alpha: number;
  color: string;
  phase: number;
  // Live spring-lagged world coordinates relative to canvas
  x: number;
  y: number;
  vx: number;
  vy: number;
  spring: number;
  damping: number;
}

const ELECTRON_COLORS = [
  '255, 255, 255', // crisp white high-energy peak
  '191, 228, 255', // ice sky-blue
  '118, 190, 255', // COMICS luminous sky-blue
  '59, 141, 248',  // azure
  '30, 92, 230',   // cobalt
];

export const ElectronCloudCanvas: React.FC<ElectronCloudCanvasProps> = ({ containerRef }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = container.clientWidth || 1200;
    let height = container.clientHeight || 720;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = container.clientWidth || 1200;
      height = container.clientHeight || 720;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const ro = new ResizeObserver(resize);
    ro.observe(container);

    // Resting anchor on the right side so it frames the left-aligned Hero typography
    const getRestPos = () => ({
      x: width < 768 ? width * 0.5 : width * 0.74,
      y: height * 0.5,
    });

    const rest = getRestPos();
    const target = { x: rest.x, y: rest.y };
    const nucleus = { x: rest.x, y: rest.y };
    let isHovering = false;

    // Build 240 probabilistic electrons across 3 orbital shells
    const ORBITAL_TILTS = [
      { rx: 0.95, ry: 0.35 },
      { rx: -0.75, ry: 0.85 },
      { rx: 0.3, ry: -1.05 },
    ];

    const electrons: ElectronParticle[] = Array.from({ length: 240 }, (_, idx) => {
      const shellRoll = Math.random();
      const shell = shellRoll < 0.28 ? 0 : shellRoll < 0.68 ? 1 : 2;

      const u = Math.random();
      let baseRadius: number;
      if (shell === 0) {
        // Dense 1s core (Gaussian-like radial concentration)
        baseRadius = 18 + Math.pow(u, 1.4) * 56;
      } else if (shell === 1) {
        // Mid 2p probability cloud
        baseRadius = 62 + Math.pow(u, 0.9) * 105;
      } else {
        // Outer diffuse 3d cloud
        baseRadius = 125 + Math.pow(u, 0.75) * 145;
      }

      const tilt = ORBITAL_TILTS[idx % ORBITAL_TILTS.length];
      const color =
        shell === 0
          ? ELECTRON_COLORS[idx % 2]
          : ELECTRON_COLORS[1 + (idx % (ELECTRON_COLORS.length - 1))];

      return {
        shell,
        baseRadius,
        theta: Math.random() * Math.PI * 2,
        phi: Math.acos(2 * Math.random() - 1),
        speedTheta: (0.008 + Math.random() * 0.018) * (shell === 0 ? 1.45 : shell === 1 ? 1.0 : 0.65),
        speedPhi: (Math.random() - 0.5) * 0.012,
        tiltX: tilt.rx + (Math.random() - 0.5) * 0.35,
        tiltY: tilt.ry + (Math.random() - 0.5) * 0.35,
        size: shell === 0 ? 1.5 + Math.random() * 1.9 : 1.1 + Math.random() * 1.8,
        alpha: shell === 0 ? 0.62 + Math.random() * 0.35 : 0.35 + Math.random() * 0.5,
        color,
        phase: Math.random() * Math.PI * 2,
        x: rest.x,
        y: rest.y,
        vx: 0,
        vy: 0,
        // Inner electrons follow cursor tightly; outer cloud trails like a wave packet
        spring: shell === 0 ? 0.14 : shell === 1 ? 0.085 : 0.05,
        damping: shell === 0 ? 0.74 : shell === 1 ? 0.78 : 0.82,
      };
    });

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      target.x = e.clientX - rect.left;
      target.y = e.clientY - rect.top;
      isHovering = true;
    };

    const onPointerLeave = () => {
      isHovering = false;
    };

    container.addEventListener('pointermove', onPointerMove, { passive: true });
    container.addEventListener('pointerleave', onPointerLeave);

    let rafId = 0;
    let time = 0;

    const renderFrame = () => {
      ctx.clearRect(0, 0, width, height);

      if (!isHovering) {
        const home = getRestPos();
        // Gentle idle orbital drift when cursor is outside Hero
        target.x = home.x + Math.sin(time * 0.45) * 18;
        target.y = home.y + Math.cos(time * 0.35) * 14;
      }

      // Smoothly move nucleus toward cursor / rest anchor
      nucleus.x += (target.x - nucleus.x) * 0.11;
      nucleus.y += (target.y - nucleus.y) * 0.11;

      const scaleFactor = Math.min(width, height) / 760;
      const cloudScale = Math.max(0.72, Math.min(1.18, scaleFactor));

      // 1. Soft Quantum Probability Density Halo (|psi|^2 glow)
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';

      const outerGlow = ctx.createRadialGradient(
        nucleus.x,
        nucleus.y,
        4,
        nucleus.x,
        nucleus.y,
        260 * cloudScale
      );
      outerGlow.addColorStop(0, 'rgba(255, 255, 255, 0.24)');
      outerGlow.addColorStop(0.16, 'rgba(118, 190, 255, 0.22)');
      outerGlow.addColorStop(0.45, 'rgba(59, 141, 248, 0.09)');
      outerGlow.addColorStop(1, 'rgba(20, 32, 168, 0)');
      ctx.fillStyle = outerGlow;
      ctx.beginPath();
      ctx.arc(nucleus.x, nucleus.y, 260 * cloudScale, 0, Math.PI * 2);
      ctx.fill();

      // 2. Subtle Precessing Orbital Rings (echoing the COMICS atom emblem)
      for (let r = 0; r < 3; r++) {
        ctx.save();
        ctx.translate(nucleus.x, nucleus.y);
        const angle = (r * Math.PI) / 3 + time * (r % 2 === 0 ? 0.12 : -0.09);
        ctx.rotate(angle);
        ctx.beginPath();
        ctx.ellipse(0, 0, 175 * cloudScale, 62 * cloudScale, 0, 0, Math.PI * 2);
        ctx.strokeStyle =
          r === 1 ? 'rgba(118, 190, 255, 0.16)' : 'rgba(191, 228, 255, 0.10)';
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.restore();
      }

      // 3. Draw & Step 240 Quantum Electrons with 3D Projection + Wave-Packet Uncertainty
      for (let i = 0; i < electrons.length; i++) {
        const el = electrons[i];

        if (!reducedMotion) {
          el.theta += el.speedTheta;
          el.phi += el.speedPhi;
        }

        // Quantum radial breathing & wave jitter
        const radialWave =
          el.baseRadius * cloudScale +
          Math.sin(time * 2.2 + el.phase) * (el.shell === 0 ? 5 : 12);

        // Spherical to 3D Cartesian
        const sx = radialWave * Math.sin(el.phi) * Math.cos(el.theta);
        const sy = radialWave * Math.sin(el.phi) * Math.sin(el.theta);
        const sz = radialWave * Math.cos(el.phi);

        // Apply 3D orbital tilt rotation
        const cosX = Math.cos(el.tiltX + time * 0.08);
        const sinX = Math.sin(el.tiltX + time * 0.08);
        const y1 = sy * cosX - sz * sinX;
        const z1 = sy * sinX + sz * cosX;

        const cosY = Math.cos(el.tiltY - time * 0.06);
        const sinY = Math.sin(el.tiltY - time * 0.06);
        const x2 = sx * cosY + z1 * sinY;
        const z2 = -sx * sinY + z1 * cosY;

        // Perspective depth factor
        const perspective = 460 / (460 - z2);
        const desiredX = nucleus.x + x2 * perspective;
        const desiredY = nucleus.y + y1 * perspective;

        if (reducedMotion) {
          el.x = desiredX;
          el.y = desiredY;
        } else {
          // Spring attraction toward orbital slot so cursor drags create dynamic cloud lag
          el.vx = (el.vx + (desiredX - el.x) * el.spring) * el.damping;
          el.vy = (el.vy + (desiredY - el.y) * el.spring) * el.damping;
          el.x += el.vx;
          el.y += el.vy;
        }

        const depthRatio = Math.max(0.45, Math.min(1.45, perspective));
        const flicker = 0.72 + 0.28 * Math.sin(time * 3.8 + el.phase);
        const drawAlpha = Math.min(0.95, el.alpha * depthRatio * flicker);
        const drawRadius = el.size * depthRatio;

        // Soft electron glow
        ctx.fillStyle = `rgba(${el.color}, ${drawAlpha * 0.28})`;
        ctx.beginPath();
        ctx.arc(el.x, el.y, drawRadius * 2.5, 0, Math.PI * 2);
        ctx.fill();

        // Crisp electron core dot
        ctx.fillStyle = `rgba(${el.color}, ${drawAlpha})`;
        ctx.beginPath();
        ctx.arc(el.x, el.y, drawRadius, 0, Math.PI * 2);
        ctx.fill();
      }

      // 4. Luminous Atomic Nucleus Core
      const coreGrad = ctx.createRadialGradient(
        nucleus.x,
        nucleus.y,
        0,
        nucleus.x,
        nucleus.y,
        24 * cloudScale
      );
      coreGrad.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
      coreGrad.addColorStop(0.35, 'rgba(118, 190, 255, 0.65)');
      coreGrad.addColorStop(1, 'rgba(59, 141, 248, 0)');
      ctx.fillStyle = coreGrad;
      ctx.beginPath();
      ctx.arc(nucleus.x, nucleus.y, 24 * cloudScale, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    };

    const animate = () => {
      time += 0.016;
      renderFrame();
      if (!reducedMotion) {
        rafId = requestAnimationFrame(animate);
      }
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerleave', onPointerLeave);
    };
  }, [containerRef]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full z-[15] pointer-events-none"
    />
  );
};
