# Board Map — 2D Hardware Circuits, Components & Assemble (TypeScript)

Interactive 2D PCB & hardware explorer written in **TypeScript** (`src/types.ts`, `src/data/`, `src/web/`, `src/build.ts`, `src/server.ts`) that compiles into a standalone zero-dependency HTML/SVG application (`index.html`) and Node HTTP server.

## Features
- **Platform Start Menu**: Choose **PC Components**, **Mobile Devices**, or **Assemble**.
- **Interactive 2D PCB Map**: Inspect copper signal/power traces, micro-vias, heatsinks (X-Ray mode), and IC pin specs.
- **Per-Slot Assemble Builder**: Pick a motherboard, then click directly on any **CPU socket** (including dual-CPU server motherboards with 2 sockets), **RAM slot**, **GPU PCIe slot**, or **NVMe M.2 / UFS slot** on the 2D board (or in the wider 440px right-hand inspector) to mount compatible hardware and inspect each part's 2D PCB.

## Hardware Catalog (54 Models)
- **PC Components**: 7 Motherboards (ATX / Micro-ATX / ITX / Dual-CPU E-ATX / NVIDIA DGX Spark GB10), 8 GPUs (Blackwell RTX 5090 / 5080 / 5070 Ti / RTX PRO 6000 / GB10, Radeon RX 9070 XT / 7900 XTX, H100 SXM5), 11 CPUs (Ryzen 9 9950X3D / 9950X, Ryzen 7 9800X3D / 7800X3D / 5800X3D / 5700X3D, Core Ultra 9, Core i9-14900KS, EPYC Turin 9755 / Genoa 9654 / Threadripper PRO 7995WX, Grace GB10), 8 RAM modules (DDR3–DDR5 UDIMM/RDIMM & 128GB Unified LPDDR5X), 5 M.2 2280 NVMe SSDs (1TB–4TB PCIe 3.0–5.0).
- **Mobile Devices**: 3 Logic Boards (Laptop, Smartphone, Handheld), 2 GPUs, 2 SoCs/CPUs, 4 RAM modules (8GB–32GB), 2 Storage modules (1TB M.2 2230 NVMe, 512GB UFS 4.0 BGA).

## Commands (TypeScript)

```powershell
npm run build   # Compile TypeScript (web + server) and generate standalone index.html & 404.html
npm start       # Build and start HTTP server at http://127.0.0.1:8080
npm test        # Run strict TypeScript typecheck + full verification suite
```
