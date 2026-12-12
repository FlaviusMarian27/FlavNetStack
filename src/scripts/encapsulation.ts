import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const bars = gsap.utils.toArray<HTMLElement>('[data-encapsulation]');
/** Nu folosim `clearProps: 'all'`: ar șterge și variabilele de culoare din atributul style. */
const ANIMATED_PROPS = 'display,width,paddingInline,transform,opacity,visibility';
const HIDDEN_PIECE = { width: 0, paddingInline: 0, autoAlpha: 0 };
/** Din ce parte vine (și încotro pleacă) o bucată: header-ele din stânga, FCS din dreapta. */
const side = (_i: number, piece: HTMLElement) => ('trailer' in piece.dataset ? 80 : -80);

const navHeight = () => document.querySelector('header')!.offsetHeight;

/** Zona în care panoul se vede pe ecran. */
const whileVisible = (bar: HTMLElement): ScrollTrigger.Vars => ({
  trigger: bar,
  start: 'top 92%',
  end: () => `bottom top+=${navHeight()}`,
});

const DIRECTIONS = {
  down: { title: 'Încapsulare', hint: 'de la stratul 7 spre 1', rotation: 0 },
  up: { title: 'Decapsulare', hint: 'de la stratul 1 spre 7', rotation: 180 },
};

/** Titlul panoului urmează direcția de scroll: textul se schimbă prin fade, săgeata se rotește. */
function followDirection(bar: HTMLElement) {
  const title = bar.querySelector('[data-direction-title]')!;
  const hint = bar.querySelector('[data-direction-hint]')!;
  const arrow = bar.querySelector('[data-direction-arrow]')!;
  let current: keyof typeof DIRECTIONS = 'down';
  let timeline: gsap.core.Timeline | undefined;

  function show(direction: keyof typeof DIRECTIONS) {
    if (direction === current) return;
    current = direction;
    const next = DIRECTIONS[direction];
    const writeText = () => {
      title.textContent = next.title;
      hint.textContent = next.hint;
    };

    timeline?.kill();
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      writeText();
      gsap.set([title, hint], { opacity: 1 });
      gsap.set(arrow, { rotation: next.rotation });
      return;
    }
    timeline = gsap
      .timeline()
      .to([title, hint], { opacity: 0, duration: 0.2, ease: 'power1.in' }, 0)
      .to(arrow, { rotation: next.rotation, duration: 0.6, ease: 'power2.inOut' }, 0)
      .add(writeText, 0.2)
      .to([title, hint], { opacity: 1, duration: 0.35, ease: 'power1.out' }, 0.22);
  }

  ScrollTrigger.create({
    ...whileVisible(bar),
    onUpdate: ({ direction }) => show(direction > 0 ? 'down' : 'up'),
  });
}

function animateBar(bar: HTMLElement) {
  const frame = bar.querySelector<HTMLElement>('[data-frame]')!;
  const bits = bar.querySelector<HTMLElement>('[data-bits]');
  const bitGroups = bar.querySelectorAll('[data-bit-group]');
  const added = bar.querySelectorAll('[data-new]');
  const ghosts = bar.querySelectorAll('[data-ghost]');
  const isPhysical = bar.dataset.encapsulation === '1';
  const animated = [frame, ...frame.children, ...(bits ? [bits, ...bitGroups] : [])];

  let timeline: gsap.core.Timeline | undefined;

  /** Oprește animația în curs și readuce bara la forma ei finală, cea din CSS. */
  function reset() {
    timeline?.kill();
    gsap.set(animated, { clearProps: ANIMATED_PROPS });
  }

  function start(delay: number) {
    reset();
    timeline = gsap.timeline({ delay, defaults: { ease: 'power3.out' }, onComplete: reset });
    return timeline;
  }

  /** Cum arată bara înainte ca stratul să-și facă treaba. */
  function prepare() {
    reset();
    if (isPhysical) {
      gsap.set(ghosts, { display: 'flex' });
      gsap.set(bits, { autoAlpha: 0 });
    } else {
      gsap.set(added, { display: 'none' });
    }
  }

  function encapsulate() {
    const tl = start(0.25);
    if (isPhysical) {
      gsap.set(ghosts, { display: 'flex' });
      tl.to(ghosts, { autoAlpha: 0, scaleY: 0.3, duration: 0.35, stagger: 0.06 }, 0.4).from(
        bitGroups,
        { autoAlpha: 0, y: -14, duration: 0.35, stagger: 0.05 },
        '-=0.35',
      );
    } else if (added.length) {
      tl.from(added, { ...HIDDEN_PIECE, x: side, duration: 0.8 });
    }
  }

  function decapsulate() {
    const tl = start(0.45);
    if (bits && !isPhysical) {
      // Stratul 2: biții primiți se adună la loc într-un cadru.
      gsap.set(bits, { display: 'flex' });
      tl.to(bitGroups, { autoAlpha: 0, y: -14, duration: 0.3, stagger: 0.04 }).from(
        frame.children,
        { autoAlpha: 0, scaleY: 0.3, duration: 0.4, stagger: 0.06 },
        '-=0.35',
      );
    } else if (ghosts.length && !isPhysical) {
      gsap.set(ghosts, { display: 'flex' });
      tl.to(ghosts, { ...HIDDEN_PIECE, x: side, duration: 0.8, ease: 'power3.inOut' });
    }
  }

  prepare();
  ScrollTrigger.create({
    ...whileVisible(bar),
    onEnter: encapsulate,
    onEnterBack: decapsulate,
    onLeaveBack: prepare,
  });

  return reset;
}

bars.forEach(followDirection);

gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
  const resets = bars.map(animateBar);
  return () => resets.forEach((reset) => reset());
});
