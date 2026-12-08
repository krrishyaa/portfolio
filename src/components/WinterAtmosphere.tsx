import { useEffect, useRef } from 'react';

interface WinterAtmosphereProps {
  enabled: boolean;
}

interface Particle {
  x: number;
  y: number;
  r: number;
  speedY: number;
  speedX: number;
  swayAmp: number;
  swayFreq: number;
  phase: number;
  opacity: number;
  kind: 'bokeh' | 'pearl' | 'crystal';
  rot: number;
  rotSpeed: number;
}

function createParticle(width: number, height: number, randomY: boolean): Particle {
  const roll = Math.random();
  const kind: Particle['kind'] = roll < 0.22 ? 'bokeh' : roll < 0.82 ? 'pearl' : 'crystal';

  return {
    x: Math.random() * width,
    y: randomY ? Math.random() * height : -20 - Math.random() * 40,
    r:
      kind === 'bokeh'
        ? 7 + Math.random() * 11
        : kind === 'crystal'
          ? 4.2 + Math.random() * 3.5
          : 1.6 + Math.random() * 2.4,
    speedY:
      kind === 'bokeh'
        ? 11 + Math.random() * 14
        : kind === 'crystal'
          ? 18 + Math.random() * 18
          : 22 + Math.random() * 26,
    speedX: (Math.random() - 0.5) * 6,
    swayAmp: kind === 'bokeh' ? 14 + Math.random() * 16 : 8 + Math.random() * 14,
    swayFreq: 0.35 + Math.random() * 0.55,
    phase: Math.random() * Math.PI * 2,
    opacity:
      kind === 'bokeh'
        ? 0.14 + Math.random() * 0.16
        : kind === 'crystal'
          ? 0.35 + Math.random() * 0.25
          : 0.48 + Math.random() * 0.35,
    kind,
    rot: Math.random() * Math.PI * 2,
    rotSpeed: (Math.random() - 0.5) * 0.6,
  };
}

function drawCrystal(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  rot: number,
  opacity: number
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.strokeStyle = `rgba(110, 148, 224, ${opacity})`;
  ctx.lineWidth = 0.95;
  ctx.lineCap = 'round';

  for (let i = 0; i < 6; i++) {
    ctx.rotate(Math.PI / 3);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -r);
    // Tiny crystalline side-branches
    ctx.moveTo(0, -r * 0.58);
    ctx.lineTo(-r * 0.24, -r * 0.78);
    ctx.moveTo(0, -r * 0.58);
    ctx.lineTo(r * 0.24, -r * 0.78);
    ctx.stroke();
  }
  ctx.restore();
}

export function WinterAtmosphere({ enabled }: WinterAtmosphereProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!enabled) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const count = Math.min(48, Math.max(26, Math.floor((width * height) / 34000)));
    const particles: Particle[] = Array.from({ length: count }, () =>
      createParticle(width, height, true)
    );

    let pointerWind = 0;
    let targetWind = 0;
    const onPointerMove = (e: PointerEvent) => {
      targetWind = ((e.clientX / Math.max(1, width)) - 0.5) * 18;
    };

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const elapsed = now / 1000;

      pointerWind += (targetWind - pointerWind) * 0.03;

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.y += p.speedY * dt;
        p.x += (p.speedX + pointerWind + Math.sin(elapsed * p.swayFreq + p.phase) * p.swayAmp) * dt;
        p.rot += p.rotSpeed * dt;

        if (p.y > height + 24) {
          particles[i] = createParticle(width, height, false);
          continue;
        }
        if (p.x < -30) p.x = width + 24;
        if (p.x > width + 30) p.x = -24;

        if (p.kind === 'bokeh') {
          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r);
          grad.addColorStop(0, `rgba(255, 255, 255, ${p.opacity * 1.4})`);
          grad.addColorStop(0.55, `rgba(205, 224, 255, ${p.opacity})`);
          grad.addColorStop(1, 'rgba(205, 224, 255, 0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.kind === 'crystal') {
          drawCrystal(ctx, p.x, p.y, p.r, p.rot, p.opacity);
        } else {
          // Pearl snow dot: crisp white core with soft cool-ice halo so it glows on cream paper
          ctx.fillStyle = `rgba(150, 182, 238, ${p.opacity * 0.42})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * 1.65, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = `rgba(255, 255, 255, ${Math.min(0.95, p.opacity + 0.25)})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden select-none"
    >
      {/* Dreamy glacial-morning top aura */}
      <div
        className="absolute inset-x-0 top-0 h-44"
        style={{
          background:
            'radial-gradient(ellipse 80% 100% at 50% -10%, rgba(196, 218, 255, 0.36) 0%, rgba(228, 238, 255, 0.14) 55%, transparent 100%)',
        }}
      />
      <canvas ref={canvasRef} className="block w-full h-full" />
    </div>
  );
}
