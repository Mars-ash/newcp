# PT Bintang Matrix Indonesia: company profile website

Bilingual (ID default, EN) company profile with scroll-driven scenes. The full spec is in [`docs/PRD.md`](docs/PRD.md).

Stack: Astro 7 (static) · Tailwind CSS 4 · Keystatic (CMS) · GSAP ScrollTrigger · three.js (lazy) · Vercel.

## Commands

| Command | What it does |
|---|---|
| `npm install` | Install dependencies (Node ≥ 22.23.4) |
| `npm run dev` | Dev server at http://localhost:4321 → `/id/`, `/en/`, CMS at `/keystatic` |
| `npm run build` | Production build into `.vercel/output` |
| `npx astro check` | Type check |

## Where things live

| Path | Contents |
|---|---|
| `src/pages/[lang]/` | Pages, one route per language (`/id/…`, `/en/…`) |
| `src/components/scenes/` | Pinned, scroll-scrubbed scenes (PRD §8) |
| `src/lib/motion/gsap.ts` | Shared GSAP setup and the desktop/mobile breakpoints |
| `src/lib/three/` | Lazy 3D viewer for the part scene |
| `src/content/singletons/` | CMS content (YAML), edited through Keystatic |
| `src/content.config.ts` | Schemas: the build fails if a translation is missing |
| `keystatic.config.ts` | CMS fields, character limits, `t()` bilingual helper |
| `src/i18n/index.ts` | Languages and interface strings |
| `src/styles/global.css` | Design tokens (PRD §11) |
| `src/assets/images/` | Photos (optimised to WebP at build) |
| `public/models/part.glb` | Optimised 3D part |
| `assets-src/3d/` | Source STEP file and raw conversions (not served) |

## 3D model pipeline

```bash
# STEP → GLB (Python package cascadio, OpenCASCADE)
python -c "import cascadio; cascadio.step_to_glb('assets-src/3d/t_bracket_05.stp', 'assets-src/3d/out/part.glb', tol_linear=0.05, tol_angular=0.3)"
# Optimise (meshopt); keep the CAD edges, no simplification
npx gltf-transform optimize assets-src/3d/out/part.glb public/models/part.glb --compress meshopt --simplify false
```

## Keystatic Cloud

Until `PUBLIC_KEYSTATIC_CLOUD_PROJECT` is set, the CMS runs in local mode (dev only). To switch to Cloud:

1. Push this repo to GitHub.
2. Create a project at keystatic.cloud and connect the repo.
3. Set `PUBLIC_KEYSTATIC_CLOUD_PROJECT=team/project` in `.env` and in Vercel.
4. Invite the 1–2 editors from Keystatic Cloud.

## Phase 0 status

See the "Phase 0 results" section in `docs/PRD.md` (§17).
