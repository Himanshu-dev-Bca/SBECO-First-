# FreshTrace — Farm-to-Fork Food Traceability & Freshness Monitoring

> A premium, cinematic product landing page for **FreshTrace**, featuring a high-fidelity **Three.js WebGPU + TSL** 3D Earth, interactive GPS supply chain trace nodes, and **GSAP ScrollTrigger** choreographed reveals.

---

## ⚡ Tech Stack

- **Framework:** React 19 + Vite 6
- **Styling:** Tailwind CSS v4 (Glassmorphism & WCAG AA dark palette)
- **3D Graphics:** Three.js WebGPU build (`three/webgpu` & `three/tsl`) with automatic WebGL2 fallback
- **Motion:** GSAP 3 + ScrollTrigger (`gsap.context()` cleanup, `prefers-reduced-motion` compliance)
- **Icons:** Lucide React

---

## 🚀 Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Local Development Server
```bash
npm run dev
```
Open your browser to `http://localhost:5173`.

### 3. Production Build
```bash
npm run build
npm run preview
```

---

## 🌍 Three.js WebGPU + TSL Architecture

The 3D hero globe is adapted from the official Three.js `webgpu_tsl_earth` example:
- **Atmosphere Fresnel Nodes:** Dynamically balances daytime cyan (`#4db2ff`) and twilight sunset orange (`#bc490b`) driven by the sun orientation dot product.
- **Trace Nodes System:** 5-6 geo-coordinate points (Origin Farm, Interstate Transit, Smart Warehouse, Retail Store, Consumer Kitchen) with pulsating beacons.
- **Curved Bezier Arcs:** 3D quadratic curves with traveling photon pulses showing batch transit across the globe.
- **Scroll Synchronization:** GSAP ScrollTrigger smoothly scrubs the globe's spherical coordinates to bring each stage's node into focus.
- **Performance Optimization:** DPR capped at 2, automatic pause via `IntersectionObserver` when scrolled off-screen, and graceful fallback for low-power devices.
