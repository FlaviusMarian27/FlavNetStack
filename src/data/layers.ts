/** Singura sursă de date pentru straturi. Componentele doar afișează ce e aici. */
/** Toate combinațiile de text și fundal au contrast de minimum 4.5:1. */
export interface LayerColors {
  /** Culoarea stratului: chip-uri, număr, banda de sus, bara de încapsulare. */
  main: string;
  /** Textul așezat peste `main`. */
  onMain: string;
  /** Text colorat pe fundalul alb. La galben și portocaliu e o nuanță mai închisă. */
  ink: string;
  /** Varianta deschisă, pentru fundalurile închise: bara de sus și pachetele din hero. */
  accent: string;
}

export interface Layer {
  number: number;
  name: string;
  /** Partea din adresa paginii stratului: /straturi/<slug>/ */
  slug: string;
  englishName: string;
  colors: LayerColors;
  pdu: string;
  /** Numele din panoul de încapsulare, dacă diferă de `pdu`. */
  encapsulationLabel?: string;
  description: string;
  /** Ce face stratul cu datele, pentru panoul de încapsulare. */
  encapsulation: string;
  chips: string[];
  /** Chip-urile care au pagină proprie: nume → partea din adresă, /straturi/<slug>/<pagină>/ */
  chipPages?: Record<string, string>;
}

/** De sus în jos, exact în ordinea în care apar pe pagină. */
export const layers: Layer[] = [
  {
    number: 7,
    name: 'Aplicație',
    slug: 'aplicatie',
    englishName: 'Application',
    colors: { main: '#5B4B8A', onMain: '#FFFFFF', ink: '#5B4B8A', accent: '#A897DB' },
    pdu: 'Date',
    description: 'Protocoalele pe care le folosesc direct programele tale.',
    encapsulation: 'Datele aplicației',
    chips: [
      'DNS', 'DHCPv4', 'DHCPv6', 'SLAAC', 'Server Web', 'HTTP', 'HTTPS', 'Server Email', 'SMTP',
      'POP3', 'IMAP', 'FTP', 'SFTP', 'TFTP', 'SSH', 'Telnet', 'SNMP', 'NTP',
    ],
  },
  {
    number: 6,
    name: 'Prezentare',
    slug: 'prezentare',
    englishName: 'Presentation',
    colors: { main: '#3E5F8A', onMain: '#FFFFFF', ink: '#3E5F8A', accent: '#86A9D6' },
    pdu: 'Date',
    description: 'Codifică, comprimă și criptează datele.',
    encapsulation: 'Datele aplicației',
    chips: [
      'TLS/SSL', 'Criptare', 'Compresie', 'Codificare (ASCII, Unicode)', 'JPEG', 'PNG', 'MP4',
    ],
  },
  {
    number: 5,
    name: 'Sesiune',
    slug: 'sesiune',
    englishName: 'Session',
    colors: { main: '#2A6C67', onMain: '#FFFFFF', ink: '#2A6C67', accent: '#63B5AD' },
    pdu: 'Date',
    description: 'Deschide, menține și închide dialogul dintre aplicații.',
    encapsulation: 'Datele aplicației',
    chips: [
      'Stabilire sesiune', 'Menținere sesiune', 'Închidere sesiune',
      'Sincronizare (checkpoint)', 'Half/Full duplex', 'RPC', 'NetBIOS',
    ],
  },
  {
    number: 4,
    name: 'Transport',
    slug: 'transport',
    englishName: 'Transport',
    colors: { main: '#426840', onMain: '#FFFFFF', ink: '#426840', accent: '#8FBA88' },
    pdu: 'Segment',
    description: 'Duce datele de la un proces la altul, prin porturi.',
    encapsulation: 'Stratul 4 adaugă header-ul TCP/UDP',
    chips: [
      'TCP', 'UDP', 'Porturi', 'Socket', 'Three-way handshake', 'Controlul fluxului',
      'Retransmisie', 'Segmentare', 'Multiplexare',
    ],
  },
  {
    number: 3,
    name: 'Rețea',
    slug: 'retea',
    englishName: 'Network',
    colors: { main: '#D9B54A', onMain: '#2A1A10', ink: '#7A5C10', accent: '#D9B54A' },
    pdu: 'Pachet',
    description: 'Adresează pachetele și le alege drumul între rețele.',
    encapsulation: 'Stratul 3 adaugă header-ul IP',
    chips: [
      'IPv4', 'IPv6', 'Subnetare', 'VLSM', 'Gateway implicit', 'ICMPv4', 'ICMPv6', 'Ping',
      'Traceroute', 'Router', 'Tabela de rutare', 'Rutare statică', 'OSPF', 'EIGRP', 'BGP',
      'NAT', 'Firewall', 'ACL', 'VPN (IPsec)',
    ],
  },
  {
    number: 2,
    name: 'Legătură de date',
    slug: 'legatura-de-date',
    englishName: 'Data Link',
    colors: { main: '#CF8046', onMain: '#2A1A10', ink: '#A04F1C', accent: '#DB925C' },
    pdu: 'Cadru',
    description: 'Livrează cadrele între dispozitivele din aceeași rețea.',
    encapsulation: 'Stratul 2 adaugă header-ul Ethernet și FCS',
    chips: [
      'Ethernet', 'Adresa MAC', 'Cadrul Ethernet', 'CSMA/CD', 'Switch', 'Tabela MAC', 'VLAN',
      'Trunk 802.1Q', 'STP', 'ARP', 'WLAN (Wi-Fi)', 'CSMA/CA', 'Subnivelul LLC', 'Subnivelul MAC',
    ],
  },
  {
    number: 1,
    name: 'Fizic',
    slug: 'fizic',
    englishName: 'Physical',
    colors: { main: '#A0433B', onMain: '#FFFFFF', ink: '#A0433B', accent: '#DE857C' },
    pdu: 'Bit',
    encapsulationLabel: 'Biți',
    description: 'Transformă biții în semnale electrice, optice sau radio.',
    encapsulation: 'Stratul 1 transformă cadrul în biți',
    chips: [
      'UTP', 'Cablu coaxial', 'Cat5e/Cat6', 'RJ-45', 'Straight-through vs Crossover', 'Fibră optică',
      'Single-mode', 'Multimode', 'Unde radio', 'Codificare', 'Lățime de bandă', 'Throughput',
      'Hub', 'Repeater', 'SPI', 'I2C', 'Nivelul fizic 802.3 (Ethernet)',
      'Nivelul fizic 802.11 (Wi-Fi)', 'Nivelul fizic 802.15.4 (ZigBee)',
    ],
    chipPages: {
      'Cablu coaxial': 'cablu-coaxial',
      'RJ-45': 'rj-45',
      UTP: 'utp',
      'Cat5e/Cat6': 'cat5e-cat6',
      'Straight-through vs Crossover': 'straight-through-vs-crossover',
      'Fibră optică': 'fibra-optica',
      'Single-mode': 'single-mode',
      Multimode: 'multimode',
      'Unde radio': 'unde-radio',
      'Lățime de bandă': 'latime-de-banda',
      Throughput: 'throughput',
      SPI: 'spi',
      I2C: 'i2c',
      Codificare: 'codificare',
      'Nivelul fizic 802.3 (Ethernet)': 'ethernet-802-3',
      'Nivelul fizic 802.11 (Wi-Fi)': 'wifi-802-11',
      'Nivelul fizic 802.15.4 (ZigBee)': 'zigbee-802-15-4',
      Hub: 'hub',
      Repeater: 'repeater',
    },
  },
];

/** Ancora secțiunii, folosită atât de navbar, cât și de secțiune. */
export const layerId = (layer: Layer) => `strat-${layer.number}`;

/** Adresa paginii stratului, relativă la baza site-ului. Paginile nu există încă. */
export const layerPagePath = (layer: Layer) => `straturi/${layer.slug}/`;

/** Pagina unui chip, dacă are una. */
export const chipPagePath = (layer: Layer, chip: string) => {
  const page = layer.chipPages?.[chip];
  return page ? `${layerPagePath(layer)}${page}/` : undefined;
};

/** Adresa completă, cu `base` din astro.config (site-ul stă în /FlavNetStack/). */
export const sitePath = (path = '') => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path}`;

/** Culorile stratului ca variabile CSS, de pus pe atributul `style`. */
export const layerStyle = ({ colors }: Layer) =>
  `--layer: ${colors.main}; --layer-text: ${colors.onMain}; ` +
  `--layer-ink: ${colors.ink}; --layer-accent: ${colors.accent}`;

/** O bucată din datele care circulă prin stivă. */
export interface DataPiece {
  label: string;
  /** Varianta pentru ecrane înguste. */
  shortLabel: string;
  /** Stratul care adaugă bucata; dă și culoarea ei. */
  addedBy: number;
  /** Trailer-ul stă după date, deci intră din dreapta. */
  trailer?: boolean;
}

/** Cadrul complet, în ordinea de pe fir. Fiecare strat vede doar ce s-a adăugat până la el. */
export const frame: DataPiece[] = [
  { label: 'Header Ethernet', shortLabel: 'Eth', addedBy: 2 },
  { label: 'Header IP', shortLabel: 'IP', addedBy: 3 },
  { label: 'Header TCP/UDP', shortLabel: 'TCP/UDP', addedBy: 4 },
  { label: 'Date', shortLabel: 'Date', addedBy: 7 },
  { label: 'FCS (trailer)', shortLabel: 'FCS', addedBy: 2, trailer: true },
];

/** Ce se transmite pe stratul Fizic: textul de mai jos, scris în biți (ASCII). */
const TRANSMITTED_TEXT = 'FlavNetStack';
export const bitGroups = [...TRANSMITTED_TEXT].map((char) =>
  char.charCodeAt(0).toString(2).padStart(8, '0'),
);
