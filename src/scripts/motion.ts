// Shared motion system: Lenis smooth scroll + GSAP ScrollTrigger + generic reveals.
// Sections import { gsap, ScrollTrigger, reduced } from here so plugins are registered once.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger, SplitText);

export const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
export { gsap, ScrollTrigger, SplitText };

declare global { interface Window { __rbLenis?: Lenis; __rbMotion?: boolean } }

export function getLenis() { return window.__rbLenis; }

export function scrollToHash(hash: string) {
  const el = document.querySelector(hash);
  if (!el) return;
  const lenis = getLenis();
  if (lenis) lenis.scrollTo(el as HTMLElement, { offset: -20, duration: 1.4 });
  else el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
}

export function initMotion() {
  if (window.__rbMotion) return;
  window.__rbMotion = true;

  if (!reduced) {
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true, wheelMultiplier: 0.95 });
    window.__rbLenis = lenis;
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  // in-page anchors go through Lenis
  document.addEventListener('click', (e) => {
    const a = (e.target as HTMLElement).closest('a[href^="#"]') as HTMLAnchorElement | null;
    if (!a || a.getAttribute('href') === '#') return;
    e.preventDefault();
    scrollToHash(a.getAttribute('href')!);
    history.replaceState(null, '', a.getAttribute('href')!);
  });

  if (reduced) return;

  // One-shot reveals use IntersectionObserver, not ScrollTrigger: ~50 triggers would be re-measured on
  // every refresh (layout work on load), while an observer costs nothing until an element arrives.
  const onEnter = (rootMargin: string, play: (els: Element[]) => void) => {
    const io = new IntersectionObserver((entries) => {
      const els = entries.filter((e) => e.isIntersecting).map((e) => e.target);
      els.forEach((el) => io.unobserve(el));
      if (els.length) play(els);
    }, { rootMargin });
    return io;
  };

  // [data-reveal]: elements are uncovered bottom-up while rising into place (smooth, GPU-friendly)
  const reveals = gsap.utils.toArray<HTMLElement>('[data-reveal]');
  gsap.set(reveals, { clipPath: 'inset(100% 0% 0% 0%)', y: 28 });
  const revealIO = onEnter('0px 0px -10% 0px', (els) =>
    gsap.to(els, {
      clipPath: 'inset(0% 0% 0% 0%)', y: 0, duration: 1, ease: 'power3.out', stagger: 0.09, overwrite: true, force3D: true,
      clearProps: 'clipPath,transform',
    }));
  reveals.forEach((el) => revealIO.observe(el));

  // [data-split]: headline lines slide up from a mask
  document.fonts.ready.then(() => {
    const splitIO = onEnter('0px 0px -15% 0px', (els) => els.forEach((el) =>
      gsap.to((el as any).__lines, { yPercent: 0, duration: 1.1, ease: 'expo.out', stagger: 0.08 })));
    document.querySelectorAll<HTMLElement>('[data-split]').forEach((el) => {
      const split = SplitText.create(el, { type: 'lines', mask: 'lines', linesClass: 'split-line' });
      gsap.set(split.lines, { yPercent: 110 });
      (el as any).__lines = split.lines;
      splitIO.observe(el);
    });
    // before 'load', ScrollTrigger refreshes on its own: refreshing here too would double the layout work
    if (document.readyState === 'complete') ScrollTrigger.refresh();
  });
}
