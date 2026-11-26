# NIKE — MOVE BEYOND
### An Independent Interactive 3D Digital Brand Experience & Footwear Showroom

**NIKE — MOVE BEYOND** is an unofficial, independent creative technology concept reimagining the digital flagship experience for Nike through real-time WebGL 3D product visualization, procedural sneaker geometry, interactive studio environments, and editorial storytelling.

> **Disclaimer:** This is an independent, unofficial creative redesign concept built for portfolio, creative technology, and engineering demonstration purposes. It is not affiliated with, endorsed by, or connected to Nike, Inc., nor does it offer real e-commerce checkout.

---

## Features

- **Hero 3D Architectural Studio**: Full-viewport Three.js product reveal featuring a multi-part procedural sneaker floating above a grounded obsidian plinth with orbit inspection, touch support, cursor parallax, and live silhouette switching.
- **Interactive 3D Product Showroom**: Filterable showcase spanning Footwear (Air Jordan, Air Force 1, Air Max, Dunk, Pegasus, Vomero, Alphafly, Vaporfly, Metcon), Apparel, and Accessories across Men, Women, Kids, and New Releases, plus instant global search and official `nike.com` product links.
- **3D Sneaker Configurator Studio (Concept)**: Real-time interactive customization allowing live swaps of base silhouettes, upper materials (Tumbled Leather, Engineered Mesh, Flyknit Weave, Suede Nubuck, Carbon Tech), part-by-part color palettes, studio environments, reset, and PNG studio snapshot export.
- **5 Distinct Editorial Sport Collections**: Purpose-built visual environments for Running, Basketball, Football, Training, and Lifestyle, each paired with custom photography and interactive 3D studio environments.
- **3D Innovation & Cushioning Lab**: Interactive exploded-view inspection separating the upper, containment cage, cushioning core (Visible Air / Zoom Air / ZoomX / Carbon Flyplate), and outsole tread with smooth exponential damping.
- **Iconic Product Stories, Brand Timeline & Athletes**: Verified historical milestones from 1964 to the modern carbon-plate era, iconic silhouette histories, athlete spotlights, and a full-bleed campaign editorial lookbook.
- **Adaptive Performance & Accessibility**: Software WebGL detection (`isSoftwareGl`), on-demand / paced rendering, `RoomEnvironment` PBR reflections, WebGL context-loss recovery with static fallbacks, keyboard navigation, and `prefers-reduced-motion` support.

---

## Technology Stack

- **Framework**: React 19 + TypeScript + Vite 8
- **3D & WebGL**: Three.js (`MeshPhysicalMaterial`, `RoomEnvironment`, `RectAreaLight`, `OrbitControls`, `ExtrudeGeometry`, `TubeGeometry`, `LatheGeometry`, procedural `CanvasTexture` PBR maps)
- **Motion**: GSAP + ScrollTrigger & Motion (`motion/react`)
- **Styling**: Tailwind CSS v4
- **Icons**: Lucide React

---

## Installation & Development

### Prerequisites
- Node.js 20+
- npm 10+

### Install Dependencies
```bash
npm install
```

### Run Development Server
```bash
npm run dev
```
The development server runs on `http://localhost:3000`.

### Type-Check & Lint
```bash
npm run lint
```

### Production Build
```bash
npm run build
npm run preview
```

---

## Project Structure

```
/
├── index.html                  # HTML entry point & typography setup
├── metadata.json               # Applet metadata
├── package.json                # Dependencies & build scripts
├── README.md                   # Project documentation
├── LICENSE                     # MIT license + trademark disclaimer
├── .gitignore                  # Git ignore rules
└── src/
    ├── main.tsx                # Application bootstrap
    ├── App.tsx                 # Top-level layout, navigation & modal orchestration
    ├── index.css               # Tailwind v4 configuration & typography tokens
    ├── data/
    │   └── catalog.ts          # Verified product catalog, collections, timelines & athletes
    ├── three/
    │   ├── ProceduralTextures.ts # Procedural leather, Flyknit, mesh, carbon & floor textures
    │   ├── SneakerBuilder.ts   # 12+ part anatomical procedural 3D sneaker generator
    │   ├── Environments.ts     # 5 Three.js studio & sport environments + lighting rigs
    │   └── SneakerViewport.tsx # Managed WebGL canvas lifecycle, damping & camera presets
    └── components/
        ├── Navbar.tsx          # Minimalist 3-zone top bar & full index navigation drawer
        ├── HeroStage.tsx       # Cinematic 3D hero reveal & collapsible bottom control dock
        ├── Showroom.tsx        # Filterable product showroom & collection switcher
        ├── ConfiguratorStudio.tsx # Live 3D sneaker material/color configurator concept
        ├── CollectionsSection.tsx # 5 distinct editorial sport collection spreads
        ├── IconicStories.tsx   # Air Jordan 1, AF1, Air Max 1, Dunk, Pegasus & Alphafly stories
        ├── InnovationLab.tsx   # Exploded-view 3D footwear engineering laboratory
        ├── BrandTimeline.tsx   # Verified 1964–2024 historical timeline
        ├── AthletesSection.tsx # Verified sport icons & discipline spotlights
        ├── CampaignSection.tsx # Editorial photography lookbook
        ├── ProductModal.tsx    # Interactive 3D & editorial product detail modal
        ├── SearchModal.tsx     # Instant catalog & story search overlay
        ├── LegalModal.tsx      # Privacy, trademark notice & unofficial concept terms
        └── Footer.tsx          # Minimalist architectural footer
```

---

## Asset & Attribution Information

- **3D Footwear & Environments**: All 3D sneaker silhouettes, exploded cushioning assemblies, environments, and PBR surface normal/roughness maps are generated procedurally in-browser via Three.js (`BufferGeometry`, `ExtrudeGeometry`, `TubeGeometry`, `CanvasTexture`) with zero external `.glb` or `.hdr` network dependencies.
- **Editorial & Studio Imagery**: Generated locally in `/src/assets/images/` for resilient hermetic rendering with styled fallback containers.

---

## Known Limitations

- As an independent concept experience, the **3D Sneaker Configurator** demonstrates real-time material and colorway exploration and is not connected to Nike By You order fulfillment.
- No checkout or payment processing is simulated; official product links direct externally to `nike.com`.
- Complex multi-pass `transmission` and `RectAreaLight` shaders automatically step down to single-pass calibrated PBR equivalents when running on software WebGL renderers (such as SwiftShader or llvmpipe).

---

## Legal & Brand Disclaimer

All Nike trademarks, product names, and brand references remain the sole property of **Nike, Inc.** This application is strictly an independent, unofficial digital design and WebGL engineering showcase.
