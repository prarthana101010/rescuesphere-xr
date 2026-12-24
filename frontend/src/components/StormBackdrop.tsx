import React, { useEffect, useRef } from 'react';
import type { WeatherMode } from '../lib/weather';

interface Drop {
  x: number;
  y: number;
  len: number;
  speed: number;
  opacity: number;
  width: number;
}

interface BoltSegment {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  width: number;
}

interface Lightning {
  segments: BoltSegment[];
  flickerPhase: number;
}

function buildBolt(startX: number, startY: number, maxH: number): BoltSegment[] {
  const segs: BoltSegment[] = [];
  const step = (x: number, y: number, depth: number, width: number, targetY: number) => {
    let cx = x;
    let cy = y;
    while (cy < targetY) {
      const len = 18 + Math.random() * 34;
      const nx = cx + (Math.random() - 0.46) * (depth === 0 ? 52 : 36);
      const ny = cy + len;
      segs.push({ x1: cx, y1: cy, x2: nx, y2: ny, width });
      if (depth < 2 && Math.random() < (depth === 0 ? 0.3 : 0.16)) {
        step(nx, ny, depth + 1, Math.max(0.6, width * 0.55), ny + 80 + Math.random() * 140);
      }
      cx = nx;
      cy = ny;
    }
  };
  step(startX, startY, 0, 2.7, maxH);
  return segs;
}

export const StormBackdrop: React.FC<{ mode?: WeatherMode; enabled?: boolean }> = ({
  mode = 'storm',
  enabled = true,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  // Strictly allow only Rain/Storm or Off (no fog, snow, or sunny overlays)
  const activeMode: 'storm' | 'rain' | 'off' =
    !enabled || mode === 'off' ? 'off' : mode === 'rain' ? 'rain' : 'storm';

  useEffect(() => {
    if (activeMode === 'off') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const dropCount = prefersReduced ? 40 : activeMode === 'storm' ? 165 : 105;
    const drops: Drop[] = Array.from({ length: dropCount }, () => {
      const depth = Math.random();
      return {
        x: Math.random() * (width + 260) - 130,
        y: Math.random() * height,
        len: 14 + depth * 32,
        speed: (activeMode === 'storm' ? 540 : 380) + depth * 560,
        opacity: (activeMode === 'storm' ? 0.15 : 0.11) + depth * 0.24,
        width: 0.75 + depth * 1.1,
      };
    });

    let activeBolt: Lightning | null = null;
    let sheetFlash = 0;
    let nextStrikeIn = 0.65;
    let lastTime = performance.now();
    let rafId = 0;
    let scanY = 0;

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', onResize);

    const render = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      ctx.clearRect(0, 0, width, height);

      if (activeMode === 'storm' && sheetFlash > 0.005) {
        const g = ctx.createRadialGradient(width * 0.58, 0, 10, width * 0.58, height * 0.22, height * 1.05);
        g.addColorStop(0, `rgba(217, 119, 6, ${sheetFlash * 0.14})`);
        g.addColorStop(0.5, `rgba(120, 90, 68, ${sheetFlash * 0.08})`);
        g.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, width, height);
        sheetFlash *= Math.pow(0.055, dt);
      }

      // Faint subtle rain shimmer sweep
      scanY = (scanY + dt * 38) % (height + 120);
      const scanGrad = ctx.createLinearGradient(0, scanY - 70, 0, scanY);
      scanGrad.addColorStop(0, 'rgba(120, 90, 68, 0)');
      scanGrad.addColorStop(1, 'rgba(120, 90, 68, 0.03)');
      ctx.fillStyle = scanGrad;
      ctx.fillRect(0, scanY - 70, width, 70);

      // Slanted rain streaks (slate-brown visible cleanly on bright warm sand)
      const windSlope = activeMode === 'storm' ? -0.2 : -0.11;
      ctx.lineCap = 'round';
      for (const d of drops) {
        d.y += d.speed * dt;
        d.x += d.speed * windSlope * dt;
        if (d.y > height + 40) {
          d.y = -40 - Math.random() * 80;
          d.x = Math.random() * (width + 260) - 100;
        }
        ctx.strokeStyle = `rgba(92, 74, 58, ${d.opacity * 0.72})`;
        ctx.lineWidth = d.width;
        ctx.beginPath();
        ctx.moveTo(d.x, d.y);
        ctx.lineTo(d.x + d.len * windSlope, d.y + d.len);
        ctx.stroke();
      }

      // Forked lightning bolts (storm mode only)
      if (activeMode === 'storm' && !prefersReduced) {
        nextStrikeIn -= dt;
        if (nextStrikeIn <= 0 && !activeBolt) {
          const sx = width * (0.2 + Math.random() * 0.68);
          activeBolt = {
            segments: buildBolt(sx, -10, height * (0.42 + Math.random() * 0.3)),
            flickerPhase: 0,
          };
          sheetFlash = 0.85 + Math.random() * 0.15;
          nextStrikeIn = 2.6 + Math.random() * 3.2;
        }

        if (activeBolt) {
          activeBolt.flickerPhase += dt;
          const flicker =
            activeBolt.flickerPhase < 0.08
              ? 1
              : activeBolt.flickerPhase < 0.14
              ? 0.28
              : activeBolt.flickerPhase < 0.21
              ? 0.92
              : Math.max(0, 1 - (activeBolt.flickerPhase - 0.21) * 3.8);

          if (flicker <= 0.01) {
            activeBolt = null;
          } else {
            ctx.strokeStyle = `rgba(217, 119, 6, ${flicker * 0.32})`;
            ctx.lineCap = 'round';
            for (const s of activeBolt.segments) {
              ctx.lineWidth = s.width * 4.2;
              ctx.beginPath();
              ctx.moveTo(s.x1, s.y1);
              ctx.lineTo(s.x2, s.y2);
              ctx.stroke();
            }
            ctx.strokeStyle = `rgba(255, 247, 237, ${flicker * 0.95})`;
            for (const s of activeBolt.segments) {
              ctx.lineWidth = s.width * 0.95;
              ctx.beginPath();
              ctx.moveTo(s.x1, s.y1);
              ctx.lineTo(s.x2, s.y2);
              ctx.stroke();
            }
          }
        }
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
    };
  }, [activeMode]);

  if (activeMode === 'off') return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[15] opacity-80"
    />
  );
};
