/** Topologia decorativă din hero. Coordonatele sunt într-un cadru de 1600 x 900. */
export type DeviceType = 'router' | 'switch' | 'server' | 'pc' | 'laptop' | 'ap';

export interface Device {
  type: DeviceType;
  x: number;
  y: number;
}

/**
 * Mijlocul cadrului rămâne liber, ca nimic să nu treacă pe sub titlu, iar marginile de sus și
 * de jos sunt goale, pentru că se taie pe ecranele late și scunde.
 */
export const devices = {
  pc1: { type: 'pc', x: 90, y: 155 },
  sw1: { type: 'switch', x: 230, y: 200 },
  ap1: { type: 'ap', x: 80, y: 395 },
  laptop1: { type: 'laptop', x: 120, y: 570 },
  r1: { type: 'router', x: 610, y: 150 },
  sw2: { type: 'switch', x: 800, y: 165 },
  r2: { type: 'router', x: 990, y: 150 },
  sw3: { type: 'switch', x: 1370, y: 200 },
  srv1: { type: 'server', x: 1510, y: 160 },
  srv2: { type: 'server', x: 1520, y: 400 },
  pc2: { type: 'pc', x: 1500, y: 575 },
  sw4: { type: 'switch', x: 1330, y: 690 },
  laptop2: { type: 'laptop', x: 1510, y: 745 },
  r3: { type: 'router', x: 980, y: 745 },
  r4: { type: 'router', x: 620, y: 745 },
  sw5: { type: 'switch', x: 280, y: 690 },
  pc3: { type: 'pc', x: 90, y: 745 },
} satisfies Record<string, Device>;

export type DeviceId = keyof typeof devices;

export interface Link {
  from: DeviceId;
  to: DeviceId;
  wireless?: boolean;
}

export const links: Link[] = [
  { from: 'pc1', to: 'sw1' },
  { from: 'ap1', to: 'sw1' },
  { from: 'laptop1', to: 'ap1', wireless: true },
  { from: 'sw1', to: 'r1' },
  { from: 'r1', to: 'sw2' },
  { from: 'sw2', to: 'r2' },
  { from: 'r2', to: 'sw3' },
  { from: 'sw3', to: 'srv1' },
  { from: 'sw3', to: 'srv2' },
  { from: 'srv2', to: 'sw4' },
  { from: 'pc2', to: 'sw4' },
  { from: 'laptop2', to: 'sw4' },
  { from: 'sw4', to: 'r3' },
  { from: 'r3', to: 'r4' },
  { from: 'r4', to: 'sw5' },
  { from: 'sw5', to: 'ap1' },
  { from: 'sw5', to: 'pc3' },
];

/** Legătura de la mijlocul căreia pornește pachetul cu indexul dat. */
export const startingLink = (index: number) => links[(index * 5) % links.length];
