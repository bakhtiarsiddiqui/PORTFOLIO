import gsap from 'gsap';
import { member } from './court';

export function cover(
  veil: HTMLDivElement,
  label: string,
  reduced: boolean,
  done: () => void,
) {
  const { model, tint } = member(label);
  const art = veil.firstElementChild;
  const duration = reduced ? 0.14 : 0.68;
  const tl = gsap.timeline({ onComplete: done });
  veil.style.background = 'radial-gradient(circle,' + tint + ', #060818 78%)';
  tl.fromTo(
    veil,
    { opacity: 0 },
    { opacity: 1, duration, ease: 'power2.out' },
    0,
  );
  if (!reduced && art) {
    const start = {
      consul: { xPercent: -58, rotation: -118, scale: 1.8 },
      strategist: { rotation: 175, scale: 0.13 },
      warden: { scale: 0.08 },
      duchess: { yPercent: -84, rotation: 32, scale: 2.2 },
      herald: { scale: 3.8, rotation: -27 },
    }[model] ?? { scale: 0.1 };
    tl.fromTo(
      art,
      { ...start, opacity: 1 },
      {
        xPercent: 0,
        yPercent: 0,
        rotation: 0,
        scale: 1,
        duration,
        ease: 'power3.out',
      },
      0,
    );
    if (model === 'warden')
      tl.fromTo(
        veil.querySelectorAll('.ice-shard'),
        { opacity: 1, x: 0, y: 0 },
        {
          opacity: 0,
          duration,
          x: (i) => Math.cos(i * 2.4) * (120 + i * 32),
          y: (i) => Math.sin(i * 2.4) * (120 + i * 28),
          ease: 'power3.out',
        },
        0,
      );
  } else if (art) tl.set(art, { opacity: 0 }, 0);
  return tl;
}
