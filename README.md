# FlavNetStack

Networking theory, layer by layer, on the OSI model.

🌐 **Live:** [flaviusmarian27.github.io/FlavNetStack](https://flaviusmarian27.github.io/FlavNetStack/)

## About

FlavNetStack is an interactive guide to the OSI model. You scroll down through the stack, from Application (layer 7) to Physical (layer 1), the same way data travels before it reaches the wire.

- **7 full-screen layers**, each with its own color
- **Components and protocols** shown on every layer (DNS, TCP, IPv4, subnetting, VLAN, ARP, UTP and more)
- **Encapsulation and decapsulation** animated at the bottom of each layer: headers are added as you scroll down and removed as you scroll up
- **Quick navigation** to any layer from the top bar
- Animated network background on the home page

## Layers

| # | Layer | PDU |
|---|-------|-----|
| 7 | Application | Data |
| 6 | Presentation | Data |
| 5 | Session | Data |
| 4 | Transport | Segment |
| 3 | Network | Packet |
| 2 | Data Link | Frame |
| 1 | Physical | Bits |

## Built with

- [Astro](https://astro.build)
- [Tailwind CSS](https://tailwindcss.com)
- [GSAP](https://gsap.com)
- TypeScript
- GitHub Pages + GitHub Actions

## Run locally

```bash
npm install
npm run dev
```

Then open `http://localhost:4321/FlavNetStack/`.

## Editing content

All layer data (names, colors, PDUs, descriptions, protocols) lives in `src/data/layers.ts`.

## Deployment

Every push to `main` builds the site and deploys it to GitHub Pages automatically (`.github/workflows/deploy.yml`).

## Roadmap

- [ ] A dedicated page for every protocol and component
- [ ] Theory and labs (GNS3, Packet Tracer, Wireshark) for each layer
- [ ] OSI vs TCP/IP comparison page

## Author

Flavius-Andrei Marian · [GitHub](https://github.com/FlaviusMarian27)