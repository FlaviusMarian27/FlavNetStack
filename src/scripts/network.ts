import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { devices, links, startingLink, type DeviceId } from '../data/network';

gsap.registerPlugin(ScrollTrigger);

/** Viteza pachetelor, în unități din viewBox pe secundă. */
const SPEED = 45;
const PULSE_EVERY_SECONDS = 2.5;

interface Packet {
  element: SVGCircleElement;
  from: DeviceId;
  to: DeviceId;
  /** Cât din legătura curentă a parcurs, între 0 și 1. */
  progress: number;
}

const neighbours = (id: DeviceId): DeviceId[] =>
  links.flatMap(({ from, to }) => (from === id ? [to] : to === id ? [from] : []));

/** La fiecare nod, pachetul pleacă mai departe și se întoarce doar dacă n-are altă cale. */
function nextHop(packet: Packet) {
  const options = neighbours(packet.to);
  const onward = options.filter((id) => id !== packet.from);
  const next = gsap.utils.random(onward.length ? onward : options);
  packet.from = packet.to;
  packet.to = next;
  packet.progress = 0;
}

function movePacket(packet: Packet, seconds: number) {
  const { x: x1, y: y1 } = devices[packet.from];
  const { x: x2, y: y2 } = devices[packet.to];
  packet.progress += (SPEED * seconds) / Math.hypot(x2 - x1, y2 - y1);
  const t = Math.min(packet.progress, 1);
  packet.element.setAttribute('cx', String(x1 + (x2 - x1) * t));
  packet.element.setAttribute('cy', String(y1 + (y2 - y1) * t));
  if (t === 1) nextHop(packet);
}

function pulseRandomDevice() {
  const device = gsap.utils.random(gsap.utils.toArray<SVGGElement>('[data-device]'));
  gsap.to(device, {
    scale: 1.1,
    svgOrigin: '0 0',
    duration: 0.9,
    ease: 'sine.inOut',
    repeat: 1,
    yoyo: true,
    overwrite: true,
  });
}

gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
  const packets = gsap.utils.toArray<SVGCircleElement>('[data-packet]').map((element, i): Packet => {
    const { from, to } = startingLink(i);
    return { element, from, to, progress: 0.5 };
  });
  let sincePulse = 0;

  const tick = (_time: number, deltaMs: number) => {
    const seconds = Math.min(deltaMs, 100) / 1000;
    packets.forEach((packet) => movePacket(packet, seconds));
    sincePulse += seconds;
    if (sincePulse > PULSE_EVERY_SECONDS) {
      sincePulse = 0;
      pulseRandomDevice();
    }
  };

  // Rulează doar cât hero-ul se vede pe ecran.
  ScrollTrigger.create({
    trigger: '#acasa',
    start: 'top bottom',
    end: () => `bottom top+=${document.querySelector('header')!.offsetHeight}`,
    onToggle: ({ isActive }) => {
      if (isActive) gsap.ticker.add(tick);
      else gsap.ticker.remove(tick);
    },
  });

  return () => gsap.ticker.remove(tick);
});
