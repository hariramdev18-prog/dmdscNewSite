import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, ScrollTrigger, registerGsapPlugins, prefersReducedMotion } from './gsapSetup';

registerGsapPlugins();

/**
 * Animates elements matched by `[data-reveal]` when entering viewport,
 * while guaranteeing full visibility if JS/GSAP does not run or under reduced motion.
 */
export function useRevealGroup(deps: unknown[] = []) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const container = containerRef.current;
      if (!container) return;

      const reduced = prefersReducedMotion();
      const items = gsap.utils.toArray<HTMLElement>('[data-reveal]', container);
      if (!items.length) return;

      if (reduced) {
        gsap.from(items, {
          opacity: 0,
          duration: 0.35,
          stagger: 0.04,
          clearProps: 'opacity',
          scrollTrigger: {
            trigger: container,
            start: 'top 88%',
            once: true,
          },
        });
        return;
      }

      ScrollTrigger.batch(items, {
        start: 'top 94%',
        once: true,
        onEnter: (batch) => {
          gsap.fromTo(
            batch,
            { y: 18, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.45,
              stagger: 0.04,
              ease: 'power2.out',
              clearProps: 'transform,opacity',
            }
          );
        },
      });
    },
    { scope: containerRef, dependencies: deps }
  );

  return containerRef;
}

/**
 * Animates numeric stat counters on scroll (`data-count-target`).
 */
export function useCounterAnimation(deps: unknown[] = []) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = ref.current;
      if (!root) return;

      const reduced = prefersReducedMotion();
      const counters = gsap.utils.toArray<HTMLElement>('[data-count-target]', root);
      const lines = gsap.utils.toArray<HTMLElement>('[data-gold-line]', root);

      if (lines.length) {
        gsap.from(lines, {
          scaleX: 0,
          transformOrigin: 'left center',
          duration: reduced ? 0.2 : 0.85,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: root,
            start: 'top 82%',
            once: true,
          },
        });
      }

      if (reduced) return;

      counters.forEach((el) => {
        const target = Number(el.dataset.countTarget || '0');
        const suffix = el.dataset.countSuffix || '';
        const obj = { val: 0 };

        gsap.to(obj, {
          val: target,
          duration: 1.4,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
          onUpdate: () => {
            el.textContent = `${Math.round(obj.val).toLocaleString('en-IN')}${suffix}`;
          },
          onComplete: () => {
            el.textContent = `${target.toLocaleString('en-IN')}${suffix}`;
          },
        });
      });
    },
    { scope: ref, dependencies: deps }
  );

  return ref;
}

/**
 * Scrubbed reading progress bar along the top of article detail pages.
 */
export function useReadingProgress() {
  const barRef = useRef<HTMLDivElement>(null);
  const articleRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    const bar = barRef.current;
    const article = articleRef.current;
    if (!bar || !article) return;

    gsap.set(bar, { scaleX: 0, transformOrigin: 'left center' });
    gsap.to(bar, {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: article,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.4,
      },
    });
  });

  return { barRef, articleRef };
}
