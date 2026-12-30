# Ayushman Dixit — Portfolio (`lukeewarmcoder2`)

Personal developer portfolio for **Ayushman Dixit**, B.Tech Computer Science & Engineering student at IILM University, Delhi — rebuilt around grounded engineering copy, genuine mathematics, Next.js 16, and a **Blood → WebAssembly** 3D particle kernel.

- **Live site:** [portfolio-zeta-five-31.vercel.app](https://portfolio-zeta-five-31.vercel.app/)
- **GitHub:** [@lukeewarmcoder2](https://github.com/lukeewarmcoder2)
- **LinkedIn:** [ayushman-dixit-a486512b6](https://www.linkedin.com/in/ayushman-dixit-a486512b6)

## Stack

- **Next.js 16** (App Router, Server Component shell, Route Handlers, dynamic OG image, `robots.js` & `sitemap.js`)
- **React 19**
- **Tailwind CSS v4** (`@tailwindcss/postcss`, `@theme` tokens in `globals.css`)
- **Framer Motion 15**
- **Blood 0.0.28 → WebAssembly** (standalone 22 KB `wasm32-unknown-unknown` math kernel powering the 3D particle webbing, with automatic JS fallback)
- **Lucide React** + crisp custom SVG brand marks (`SocialIcons.jsx`)
- **ESLint 9** with `eslint-config-next/core-web-vitals`

## Mathematical Systems Under the Hood (`App/web/lib/math.js`)

- **Proportions & Rhythm:** Golden-ratio split grids ($\varphi = 1.618$), Fibonacci spacing cadence (`8, 13, 21, 34, 55, 89, 144` px), and a fluid perfect-fourth typographic scale.
- **3D Webbing (`blood/math_kernel.blood` + `ParticleBackground.jsx`):** Golden-angle **Fibonacci sphere** point initialization, **near-plane-clipped perspective projection** ($z_{\text{cam}} > z_{\min}$), **Gaussian radial falloff** cursor repulsion, and **frame-rate independent exponential damping** (`1 - exp(-λΔt)`). Compiled from **Blood** to `/wasm/math_kernel.wasm` (zero imports, 22 KB) with automatic fallback to `lib/math.js`. Scales cleanly with `devicePixelRatio` and pauses when the tab is hidden.
- **Interactive Tilt & Cursor (`TiltCard.jsx`, `CustomCursor.jsx`):** Unit-disk clamped 3D tilt angles with directional specular glow and damped cursor ring tracking.
- **Harmonic Geometry (`SectionDivider.jsx`, `GeometricMotif.jsx`):** Deterministic sine-superposition SVG waves with unique `useId()` gradients and rotating 3:2 / 5:4 Lissajous orbital curves.
- **Accurate Stats (`AnimatedCounter.jsx`, `api/github/route.js`):** Quintic ease-out counter and **Hamilton (Largest Remainder) apportionment** so GitHub language percentages always sum to exactly `100%`.

## Sections & Features

- **Hero:** Golden-ratio split layout, lazy-loaded background video with reduced-motion respect, Lissajous orbital diagram, snapshot metrics, and resume download.
- **About & Education:** Grounded bio, education timeline (IILM University & Virendra Public School), working principles, and build journey log.
- **Skills:** 6-column bento grid covering Languages (Python, JS, TS, C++), AI/ML & Vision (PyTorch, TensorFlow, HuggingFace, OpenCV), Web & Full-Stack, Desktop/Cloud/Tools, and CS fundamentals.
- **Projects:** Balanced 3×3 filterable showcase (`All`, `AI & ML`, `CV & Systems`, `Full-Stack`) with 9 real builds from `github.com/lukeewarmcoder2` (Jarvis, AI Code Reviewer, GPT-2 Fine-Tuner, BeatCut, Custom Linux OS, Face Recognition Attendance, MatchLab, Monthly Budget Tracker, Multiplayer Slot Machine) and accessible detail modals (Escape key, scroll lock, `role="dialog"`).
- **In the Workbench:** Live spotlight on `coustom-os` (Linux + PyQt6), Jarvis dual-LLM backend, the Blood → Wasm kernel, and daily DSA focus.
- **Certifications & Hackathons:** Filterable grid of 11 credentials (Corizo internship & training, HackO'Clock 2.0, Pendo.io, 4 Google Cloud badges, LetsUpgrade, HP LIFE, Digital Marketing).
- **Tech Stack:** Tool badges and pause-on-hover infinite marquee.
- **GitHub Activity:** Server-cached `/api/github` route with graceful rate-limit fallback, accurate metrics (`Repos`, `Followers`, `Following`, `Total Stars`), Hamilton language mix bar, and top repositories.
- **Command Palette (`Ctrl/Cmd + K`):** Keyboard-navigable quick jump across sections, projects, resume download, email copy, and social links.
- **Contact & Footer:** Honeypot-protected Formspree contact form, copy-email button, and social links.

## Project Structure

```text
portfolio/
├── blood/                        # Blood 0.0.28 -> WebAssembly math kernel
│   ├── package.blood             # Manifest with explicit FFI exports
│   └── math_kernel.blood         # 3D projection, Gaussian repulsion & 5 unit tests
├── App/
│   ├── package.json              # Workspace root
│   └── web/                      # Next.js 16 app (Vercel Root Directory)
│       ├── app/
│       │   ├── api/github/route.js
│       │   ├── globals.css       # Tailwind v4 @theme & φ / Fibonacci tokens
│       │   ├── icon.svg
│       │   ├── layout.jsx        # Fonts, metadata, viewport, JSON-LD
│       │   ├── opengraph-image.jsx
│       │   ├── page.jsx          # Server Component shell
│       │   ├── robots.js
│       │   └── sitemap.js
│       ├── components/           # Shell, Navbar, CommandPalette, math canvas/UI
│       ├── data/portfolio.js     # Single source of truth for all content
│       ├── lib/                  # bloodWasm.js, math.js & utils.js
│       ├── public/               # resume.pdf, video.mp4 & wasm/math_kernel.wasm
│       └── sections/             # Hero, About, Skills, Projects, Certifications, etc.
├── vercel.json
└── README.md
```

## Rebuilding the Blood → Wasm Kernel

The compiled binary (`App/web/public/wasm/math_kernel.wasm`) is committed so Vercel builds require zero extra tooling. To edit and rebuild locally with Blood 0.0.28+:

```bash
cd blood
blood check && blood lint && blood test
blood build --release --emit cdylib --target wasm32-unknown-unknown -o ../App/web/public/wasm/math_kernel.wasm
```

## Updating Content

Edit **[App/web/data/portfolio.js](App/web/data/portfolio.js)** to update your bio, semester/year, projects, direct GitHub repo URLs, live demo URLs, skills, or certifications. Replace `App/web/public/resume.pdf` (keep filename strictly lowercase) to update the downloadable resume.

## Local Development

```bash
cd App
npm install
npm run dev
```

Or run scripts directly inside `App/web`:

```bash
npm run lint
npm run build
npm run start
```

Optionally set `GITHUB_TOKEN` (server-side env var on Vercel) to raise GitHub API rate limits and `NEXT_PUBLIC_SITE_URL` if deploying to a custom domain.

## Deployment (Vercel)

- **Root Directory:** `App/web`
- **Framework:** Next.js
- Uses root `vercel.json` and `App/web/next.config.mjs`.
