import { useEffect } from 'react';

/**
 * Zero-repaint GPU spotlight controller.
 * Moves a single fixed radial-gradient disc via transform: translate3d() with silky
 * lerp inertia so moving the cursor never triggers mask-image or layout repaints.
 * Automatically sleeps at 0% CPU when settled.
 */
export default function BackgroundAurora() {
  useEffect(() => {
    const spot = document.querySelector('.pf-spot');
    if (!spot) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let halfW = spot.offsetWidth * 0.5 || 340;
    let halfH = spot.offsetHeight * 0.5 || 340;

    let targetX = window.innerWidth * 0.5;
    let targetY = window.innerHeight * 0.38;
    let currX = targetX;
    let currY = targetY;
    let targetOpacity = 0;
    let currOpacity = 0;
    let rafId = 0;

    const apply = () => {
      spot.style.transform = `translate3d(${(currX - halfW).toFixed(1)}px, ${(currY - halfH).toFixed(1)}px, 0)`;
      spot.style.opacity = currOpacity.toFixed(3);
    };

    const tick = () => {
      const dx = targetX - currX;
      const dy = targetY - currY;
      const dOp = targetOpacity - currOpacity;

      // Silky damped glide
      currX += dx * 0.08;
      currY += dy * 0.08;
      currOpacity += dOp * 0.065;

      apply();

      if (Math.abs(dx) > 0.6 || Math.abs(dy) > 0.6 || Math.abs(dOp) > 0.008) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const start = () => {
      if (!rafId) rafId = requestAnimationFrame(tick);
    };

    const onMove = (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
      targetOpacity = 1;
      start();
    };

    const onLeave = () => {
      targetOpacity = 0;
      start();
    };

    const onResize = () => {
      halfW = spot.offsetWidth * 0.5 || 340;
      halfH = spot.offsetHeight * 0.5 || 340;
    };

    apply();
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    document.addEventListener('pointerleave', onLeave);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return null;
}
