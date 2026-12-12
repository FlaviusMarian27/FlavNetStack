/**
 * Un gest de rotiță = o secțiune.
 *
 * Cu scroll-snap `mandatory`, browserul trage pagina înapoi dacă rotița nu a trecut de
 * jumătatea ecranului, deci cu un mouse obișnuit ai rămâne blocat pe loc.
 * Touch-ul, tastatura și bara de scroll folosesc în continuare snap-ul din CSS.
 */
const LOCK_MS = 700;
const GESTURE_GAP_MS = 150;
const MIN_DELTA = 30;
const LINE_HEIGHT = 40;

const sections = [...document.querySelectorAll<HTMLElement>('.screen-section')];

let lockedUntil = 0;
let lastTime = 0;
let lastDelta = 0;
let travelled = 0;

/** Secțiunea care acoperă mijlocul ecranului. */
function currentIndex(): number {
  const middle = window.innerHeight / 2;
  return sections.findLastIndex((section) => section.getBoundingClientRect().top <= middle);
}

/** Pe ecrane mici, o secțiune poate fi mai înaltă decât ecranul: întâi se derulează ea. */
function hasMoreToScroll(section: HTMLElement, direction: number): boolean {
  const { top, bottom } = section.getBoundingClientRect();
  const navHeight = sections[0].offsetTop;
  return direction > 0 ? bottom - window.innerHeight > 4 : navHeight - top > 4;
}

function onWheel(event: WheelEvent) {
  const isZoom = event.ctrlKey;
  const isHorizontal = Math.abs(event.deltaX) > Math.abs(event.deltaY);
  const snapIsOff = getComputedStyle(document.documentElement).scrollSnapType === 'none';
  if (isZoom || isHorizontal || snapIsOff) return;

  const now = performance.now();
  const isLocked = now < lockedUntil;
  const index = currentIndex();
  if (!isLocked && hasMoreToScroll(sections[index], Math.sign(event.deltaY))) return;

  event.preventDefault();

  const delta = event.deltaMode === WheelEvent.DOM_DELTA_LINE ? event.deltaY * LINE_HEIGHT : event.deltaY;
  const isNewGesture = now - lastTime > GESTURE_GAP_MS;
  // Inerția de pe trackpad scade continuu; rotița trimite mereu aceeași valoare.
  const isInertia = !isNewGesture && Math.abs(delta) < Math.abs(lastDelta);
  if (isNewGesture || Math.sign(delta) !== Math.sign(travelled)) travelled = 0;
  lastTime = now;
  lastDelta = delta;

  if (isLocked || (isInertia && travelled === 0)) return;

  travelled += delta;
  if (Math.abs(travelled) < MIN_DELTA) return;

  sections[index + Math.sign(travelled)]?.scrollIntoView({ block: 'start' });
  travelled = 0;
  lockedUntil = now + LOCK_MS;
}

window.addEventListener('wheel', onWheel, { passive: false });
