# Rahul R.M. — Portfolio 🚀

[![React](https://img.shields.io/badge/React-19.2-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-7.3-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Three.js](https://img.shields.io/badge/Three.js-0.184-black?style=for-the-badge&logo=three.js&logoColor=white)](https://threejs.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)

> An interactive, motion-driven portfolio crafted for Full Stack Development and Creative Engineering. Built with high performance, fluid WebGL graphics, dynamic micro-interactions, responsive Bento Grid architecture, and serverless email delivery.

---

## ✨ Features & Architecture

### 🌌 1. Dual-Layer Interactive Hero
- **Raw WebGL Shader Background**: Custom fragment shader computing procedural value-noise ambient fields in real-time.
- **Three.js Particle Simulation**: A 3D field of 500 "R/M" monogram particles reacting with cursor repulsion physics and click-to-implode force fields.
- **Performance Optimized**: Frame loops automatically pause when the hero scrolls out of view via `IntersectionObserver`.

### 🍱 2. Modern Bento Grid Projects Showcase
- **Asymmetric Bento Layout**: Hierarchical grid highlighting flagship creations alongside production systems.
- **Radial Mouse Spotlight Glow**: Dynamic CSS custom property tracking (`--mouse-x`, `--mouse-y`) projecting fluid radial glows over cards on hover.
- **Real-Time Search & Category Filters**: Instant search by title, tech stack keywords, or category pills (*Full Stack, Frontend & UI, Creative & 3D, Computer Vision*) with live match count badges.
- **Live Status & Metric Ribbons**: Status indicators (*Live & Deployed, Production, Prototype*) and key impact metrics (e.g., *119,000+ Real Catalog Stars*, *60 FPS Organic Flight Paths*).

### 🔍 3. Interactive Case Study Deep-Dive Modal
- **React Portal Mounting**: Built with `createPortal(..., document.body)` to avoid ancestor transform clipping and ensure crisp viewport centering.
- **2-Column Responsive Layout**: Visual preview banner, live metric badge, and role/timeline matrix on the left; structured architectural highlights (`▹`) and tech cloud on the right.
- **Accessible & Dismissable**: Full keyboard accessibility (`Escape` key support), outside click backdrop dismissal, and background scroll locking.

### 🪐 4. 3D Fibonacci Tech Sphere
- **Golden-Angle Spherical Distribution**: Visualizes core competencies across a dynamic 3D sphere using simple-icon CDN badges.
- **Drag-to-Spin Inertia**: Smooth pointer events with rotational momentum, rAF throttling, and depth-based scale/opacity projection.

### 🎨 5. Dynamic Theme Engine
- **4 Runtime Themes**: Seamlessly toggle between **B&W (Monochrome)**, **Cyber (Cyberpunk)**, **Emerald (Forest)**, and **Sunset**.
- **Real-Time Palette Switching**: Instant updates across all CSS design tokens and WebGL hero shader color matrices simultaneously.

### 📬 6. Serverless Contact Integration
- **Web3Forms Delivery**: Direct form submission straight to your inbox with zero backend maintenance required.
- **Built-in Spam Protection**: Invisible honeypot trap preventing automated spam submissions.
- **Smart Fallbacks**: Direct 1-click clipboard copy for email address (`rmrahul735@gmail.com`) with instant toast confirmation and automatic `mailto:` client fallback.

---

## 📁 Project Structure

```bash
portfolio-app/
├── public/
│   └── thumbs/                # High-res project preview thumbnails
├── src/
│   ├── components/            # React UI components
│   │   ├── About.tsx          # Biography & creative manifesto
│   │   ├── Contact.tsx        # Contact form with Web3Forms & email copy
│   │   ├── Cursor.tsx         # Custom interactive magnetic cursor
│   │   ├── Footer.tsx         # Marquee ticker & copyright footer
│   │   ├── Hero.tsx           # Canvas containers for WebGL + Three.js
│   │   ├── Nav.tsx            # Navigation bar & curtain menu for mobile
│   │   ├── Overlays.tsx       # Grain texture & architectural grid lines
│   │   ├── ProjectCard.tsx    # Bento Grid card with mouse spotlight glow
│   │   ├── ProjectModal.tsx   # Case study portal modal dialog
│   │   ├── TechStack.tsx      # 3D interactive spinning tech sphere
│   │   ├── ThemeSelector.tsx  # Floating theme switcher
│   │   ├── WordReveal.tsx     # Staggered typography reveal animation
│   │   └── Work.tsx           # Projects showcase, search & filter toolbar
│   ├── data/
│   │   ├── projects.ts        # Project metadata, metrics, highlights & tags
│   │   └── techStack.ts       # Technologies, icon slugs & brand colors
│   ├── hooks/
│   │   ├── useCursor.ts       # Smooth cursor position interpolation
│   │   ├── useInView.ts       # IntersectionObserver scroll trigger hook
│   │   └── useInteractions.ts # Document-level magnetic pull & 3D tilt
│   ├── theme/
│   │   └── themes.ts          # Color palettes, CSS vars & WebGL presets
│   ├── three/
│   │   ├── heroParticles.ts   # Three.js particle simulation & physics
│   │   └── heroWebGL.ts       # Raw WebGL value-noise shader background
│   ├── App.tsx                # Main application orchestrator & scroll-spy
│   ├── index.css              # Design tokens, typography & animations
│   └── main.tsx               # Application entry point
├── .env.example               # Environment variables template
├── index.html                 # HTML shell with Google Fonts
├── package.json               # Dependencies & build scripts
├── tsconfig.json              # TypeScript configuration
└── vite.config.ts             # Vite build configuration
```

---

## 🛠️ Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (version 18+ recommended)
- [npm](https://www.npmjs.com/) or [pnpm](https://pnpm.io/)

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/Me-FoxXY/Portfolio.git
   cd Portfolio
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure Environment Variables**:
   Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
   *(Optional)* Get a free [Web3Forms](https://web3forms.com) access key to enable direct email delivery to your inbox:
   ```env
   VITE_WEB3FORMS_ACCESS_KEY=your-access-key-here
   ```

4. **Start the local development server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 📦 Production Build

To compile TypeScript and create an optimized production bundle:

```bash
npm run build
```

To test and preview the production build locally:

```bash
npm run preview
```

---

## 🚀 Deployment

The portfolio builds into static HTML/CSS/JS files in the `dist/` directory and can be deployed to any static hosting provider:

### Vercel
1. Push your code to GitHub.
2. Import the repository into [Vercel](https://vercel.com).
3. Set the Environment Variable `VITE_WEB3FORMS_ACCESS_KEY` in project settings.
4. Deploy!

### Netlify
1. Connect your GitHub repository to [Netlify](https://www.netlify.com).
2. Set Build Command: `npm run build` and Publish Directory: `dist`.
3. Add `VITE_WEB3FORMS_ACCESS_KEY` to Environment Variables.

---

## 👤 Author

**Rahul R.M.**
- Portfolio: [rahul-rm.vercel.app](https://github.com/Me-FoxXY/Portfolio)
- GitHub: [@Me-FoxXY](https://github.com/Me-FoxXY)
- Email: [rmrahul735@gmail.com](mailto:rmrahul735@gmail.com)

---

## 📄 License

This project is licensed under the MIT License — feel free to use it as inspiration for your own portfolio!