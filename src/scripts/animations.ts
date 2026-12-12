import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const sections = gsap.utils.toArray<HTMLElement>('[data-layer]');

/** Evidențiază în navbar stratul care acoperă mijlocul ecranului. */
function trackActiveLayer() {
  for (const section of sections) {
    const link = document.querySelector(`[data-nav-link="${section.id}"]`);
    ScrollTrigger.create({
      trigger: section,
      start: 'top center',
      end: 'bottom center',
      onToggle: ({ isActive }) => {
        if (isActive) link?.setAttribute('aria-current', 'true');
        else link?.removeAttribute('aria-current');
      },
    });
  }
}

function animateHero() {
  gsap
    .timeline({ defaults: { ease: 'power3.out', duration: 0.8 } })
    .from('[data-hero="title"]', { autoAlpha: 0, y: -40 })
    .from('[data-hero="dash"]', { scaleX: 0, transformOrigin: 'left', duration: 0.4, stagger: 0.07 }, '-=0.4')
    .from('[data-hero="text"]', { autoAlpha: 0, duration: 0.6, stagger: 0.12 }, '-=0.5');

  gsap.to('[data-arrow]', {
    y: 12,
    duration: 0.9,
    ease: 'sine.inOut',
    repeat: -1,
    yoyo: true,
    scrollTrigger: { trigger: '#acasa', toggleActions: 'play pause resume pause' },
  });
}

/** Numărul și titlul intră din stânga, apoi apar chip-urile, unul după altul. */
function animateLayer(section: HTMLElement) {
  gsap
    .timeline({
      defaults: { ease: 'power3.out' },
      scrollTrigger: { trigger: section, start: 'top 60%', once: true },
    })
    .from(section.querySelectorAll('[data-layer-title]'), {
      autoAlpha: 0,
      x: -90,
      duration: 0.8,
      stagger: 0.1,
    })
    .from(
      section.querySelectorAll('[data-layer-text]'),
      { autoAlpha: 0, duration: 0.5, stagger: 0.08 },
      '-=0.45',
    )
    // Se animează învelișul chip-ului, nu chip-ul: GSAP scrie `scale: none` inline
    // pe elementele lui, ceea ce ar anula hover-ul.
    .from(
      section.querySelectorAll('[data-layer-chip]'),
      { autoAlpha: 0, scale: 0.85, duration: 0.4, stagger: { amount: 0.7 } },
      '-=0.6',
    );
}

trackActiveLayer();

gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
  animateHero();
  sections.forEach(animateLayer);
});

// GSAP a setat deja starea inițială, deci nu mai e nevoie de ascunderea din CSS.
document.documentElement.classList.remove('anim-pending');
