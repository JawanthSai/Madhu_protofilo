import { useEffect, useRef } from 'react';

export default function AmbientBackground({ theme }) {
  const canvasRef = useRef(null);
  const glowRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let animationId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const mouse = { x: -9999, y: -9999 };
    const particleCount = Math.min(72, Math.max(36, Math.floor((width * height) / 22000)));

    const particles = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      radius: Math.random() * 1.8 + 0.9,
      hue: Math.random() > 0.5 ? 'emerald' : 'sky',
    }));

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${e.clientX - 240}px, ${
          e.clientY - 240
        }px, 0)`;
      }
    };

    const handleMouseLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseleave', handleMouseLeave);

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const isDark = theme === 'dark';

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (!prefersReducedMotion) {
          p.x += p.vx;
          p.y += p.vy;

          if (p.x < 0 || p.x > width) p.vx *= -1;
          if (p.y < 0 || p.y > height) p.vy *= -1;

          // Subtle cursor push
          const dxMouse = p.x - mouse.x;
          const dyMouse = p.y - mouse.y;
          const distMouse = Math.hypot(dxMouse, dyMouse);
          if (distMouse < 130 && distMouse > 0) {
            const force = (130 - distMouse) / 130;
            p.x += (dxMouse / distMouse) * force * 0.9;
            p.y += (dyMouse / distMouse) * force * 0.9;
          }
        }

        // Draw particle dot
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        if (p.hue === 'emerald') {
          ctx.fillStyle = isDark
            ? 'rgba(52, 211, 153, 0.55)'
            : 'rgba(16, 185, 129, 0.35)';
        } else {
          ctx.fillStyle = isDark
            ? 'rgba(56, 189, 248, 0.55)'
            : 'rgba(14, 165, 233, 0.35)';
        }
        ctx.fill();

        // Connect nearby particles
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = Math.hypot(dx, dy);

          if (dist < 135) {
            const alpha = (1 - dist / 135) * (isDark ? 0.22 : 0.14);
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle =
              p.hue === 'emerald'
                ? `rgba(16, 185, 129, ${alpha})`
                : `rgba(56, 189, 248, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        // Connect particle to cursor
        const dCursor = Math.hypot(p.x - mouse.x, p.y - mouse.y);
        if (dCursor < 165) {
          const alpha = (1 - dCursor / 165) * (isDark ? 0.35 : 0.22);
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(34, 211, 238, ${alpha})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      if (!prefersReducedMotion) {
        animationId = requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [theme]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Architectural Grid */}
      <div className="bg-grid-pattern absolute inset-0 opacity-75 dark:opacity-100" />

      {/* Vivid Drifting Aurora Orbs */}
      <div className="animate-aurora-slow absolute -top-40 -left-32 h-[34rem] w-[34rem] rounded-full bg-emerald-400/18 blur-[120px] dark:bg-emerald-500/18" />
      <div className="animate-aurora-reverse absolute top-1/3 -right-32 h-[36rem] w-[36rem] rounded-full bg-sky-400/20 blur-[130px] dark:bg-cyan-500/16" />
      <div className="animate-aurora-slow absolute -bottom-32 left-1/3 h-[30rem] w-[30rem] rounded-full bg-indigo-400/16 blur-[120px] dark:bg-indigo-500/18" />

      {/* Interactive Cursor Spotlight */}
      <div
        ref={glowRef}
        className="hidden h-[480px] w-[480px] rounded-full bg-radial from-cyan-400/14 via-emerald-400/6 to-transparent blur-2xl transition-transform duration-150 ease-out lg:block dark:from-emerald-400/14 dark:via-cyan-400/8"
        style={{ transform: 'translate3d(-9999px, -9999px, 0)' }}
      />

      {/* Interactive Constellation Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
