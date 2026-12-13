import { useEffect, useRef } from 'react';

interface InteractiveDotsCanvasProps {
  containerRef: React.RefObject<HTMLElement | null>;
}

export function InteractiveDotsCanvas({ containerRef }: InteractiveDotsCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const spacing = 28;
    const baseRadius = 1.35;
    const maxRadius = 3.8;
    const influenceRadius = 160;
    const baseColor = { r: 13, g: 33, b: 55 }; // #0D2137 brandNavy
    const activeColor = { r: 255, g: 142, b: 43 }; // #FF8E2B brandOrange

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let rafId = 0;

    const pointer = {
      targetX: -9999,
      targetY: -9999,
      x: -9999,
      y: -9999,
      active: false,
      intensity: 0,
    };

    function resize() {
      if (!container || !canvas || !ctx) return;
      const rect = container.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (prefersReducedMotion) {
        drawFrame(false);
      }
    }

    function drawFrame(scheduleNext = true) {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);

      if (!prefersReducedMotion) {
        const targetIntensity = pointer.active ? 1 : 0;
        pointer.intensity += (targetIntensity - pointer.intensity) * 0.12;
        if (pointer.active) {
          pointer.x += (pointer.targetX - pointer.x) * 0.22;
          pointer.y += (pointer.targetY - pointer.y) * 0.22;
        }
      }

      const cols = Math.ceil(width / spacing) + 1;
      const rows = Math.ceil(height / spacing) + 1;
      const offsetX = (width - (cols - 1) * spacing) / 2;
      const offsetY = (height - (rows - 1) * spacing) / 2;

      for (let row = 0; row < rows; row++) {
        const baseY = offsetY + row * spacing;
        for (let col = 0; col < cols; col++) {
          const baseX = offsetX + col * spacing;

          let radius = baseRadius;
          let alpha = 0.14;
          let r = baseColor.r;
          let g = baseColor.g;
          let b = baseColor.b;
          let drawX = baseX;
          let drawY = baseY;

          if (!prefersReducedMotion && pointer.intensity > 0.01) {
            const dx = pointer.x - baseX;
            const dy = pointer.y - baseY;
            const dist = Math.hypot(dx, dy);

            if (dist < influenceRadius) {
              const raw = 1 - dist / influenceRadius;
              const falloff = raw * raw * (3 - 2 * raw) * pointer.intensity;

              radius = baseRadius + (maxRadius - baseRadius) * falloff;
              alpha = 0.14 + 0.72 * falloff;

              r = Math.round(baseColor.r + (activeColor.r - baseColor.r) * falloff);
              g = Math.round(baseColor.g + (activeColor.g - baseColor.g) * falloff);
              b = Math.round(baseColor.b + (activeColor.b - baseColor.b) * falloff);

              if (dist > 0.5) {
                const pull = 6 * falloff;
                drawX += (dx / dist) * pull;
                drawY += (dy / dist) * pull;
              }
            }
          }

          ctx.beginPath();
          ctx.arc(drawX, drawY, radius, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;
          ctx.fill();
        }
      }

      if (scheduleNext && !prefersReducedMotion) {
        rafId = window.requestAnimationFrame(() => drawFrame(true));
      }
    }

    function handleMouseMove(e: MouseEvent) {
      if (!container || prefersReducedMotion) return;
      const rect = container.getBoundingClientRect();
      pointer.targetX = e.clientX - rect.left;
      pointer.targetY = e.clientY - rect.top;
      if (!pointer.active) {
        pointer.x = pointer.targetX;
        pointer.y = pointer.targetY;
        pointer.active = true;
      }
    }

    function handleMouseLeave() {
      pointer.active = false;
    }

    container.addEventListener('mousemove', handleMouseMove);
    container.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('resize', resize);

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(resize);
      resizeObserver.observe(container);
    }

    resize();
    if (!prefersReducedMotion) {
      rafId = window.requestAnimationFrame(() => drawFrame(true));
    }

    return () => {
      container.removeEventListener('mousemove', handleMouseMove);
      container.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('resize', resize);
      if (resizeObserver) resizeObserver.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [containerRef]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none z-0"
    />
  );
}
