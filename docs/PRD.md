# PT Bintang Matrix Indonesia (BMI) — Company Profile Website PRD

> **Status:** Draft v0.5 · 2026-12-10
>
> **Changes from v0.1:**
> - Company set to BMI.
> - Facts taken from the latest company profile PDF.
> - Page structure follows bintangmatrixindonesia.com.
> - Company staff edit content after launch.
> - Scroll-driven experience with pinned sections and scroll-scrubbed animation.
>
> **Changes in v0.3:** confirmed postal code 17153, site area 1.4 ha, the official phone and email, and that BKP and BMI are under one management.
>
> **Changes in v0.4:**
> - All fact conflicts in §5.3 are resolved: forming and CNC forming total 12; "stang" is the vehicle handlebar BMI produces; the contact person's name is not published.
> - No WhatsApp CTA, because there is no WhatsApp number.
> - No wording about the shared site or the group relationship on the website.
> - Domain is bintangmatrixindonesia.com only.
>
> **Changes in v0.5:**
> - Default language: Indonesian. CMS editors: 1–2.
> - The food tray is an ordinary product category (no dedicated page or scene). The 3D scene uses whatever `.glb` part BMI supplies.
> - Launch with existing photos; the photo shoot comes later.
> - No backup RFQ inbox. The business process map is not shown.
> - Analytics: Vercel Web Analytics. The customer list is used as-is.
>
> **Update:** UI palette confirmed against the logo and approved from the colour preview (§11). 3D part received as `t_bracket_05.stp` (§8.6).
>
> **Phase 0 (2026-12-10):** stack scaffolded; spikes ①②④⑤ pass; ③ (Keystatic Cloud) and the Android device test wait on accounts and a phone. Results in §17.

---

## 1. Document Overview

| | |
|---|---|
| **Product** | Bilingual (Indonesian + English) B2B company profile website for **PT Bintang Matrix Indonesia (BMI)** |
| **Business** | Metal stamping and forming manufacturer in Bekasi with in-house dies, jigs and fixtures; also makes an SNI-certified stainless-steel food tray |
| **Primary audience** | Procurement, engineering and QA teams at automotive, motorcycle, electrical and household-goods manufacturers (tier-1 suppliers and OEM groups) |
| **Primary business outcome** | Build trust with qualified B2B visitors and convert interest into **quotation requests (RFQ)**, calls and emails |
| **Signature experience** | Scroll-driven storytelling: pinned (sticky) sections whose animations are **scrubbed by scroll position**, moving forward and backward with the scroll and never autoplaying |
| **Stack** | Astro 7 + Keystatic CMS (staff-edited via Keystatic Cloud) + Tailwind CSS 4 + GSAP ScrollTrigger (+ three.js for optional `.glb` models), on Vercel |
| **Content sources** | ① `COMPANY PROFILE BMI.pdf`, the latest edition (45 pages): **primary source for company facts**. ② bintangmatrixindonesia.com: **reference for section structure**, quality policy and history text. ③ Official certificates: legal name and address |
| **Earlier builds** | `C:\laragon\www\bmicompanyprofile` (Astro) and `new-wcp/bmi-website` (Laravel) are structural references only. Their facts come from the older PDF (e.g. "21 presses") and must not be copied |

**In scope:**
- Metal stamping and forming parts (automotive, motorcycle, electrical, sub-assy, strip and wire), including vehicle handlebars.
- **Dies, jigs and fixtures.**
- **Food tray (SNI 9369:2025).**

**Out of scope:**
- Conveyor systems and pipe racking. They appear in the PDF ("Services Project") but are excluded from the website.
- E-commerce and pricing, a customer portal, careers and news.

## 2. Product Vision

A procurement or engineering visitor should *feel* BMI's process (coil in, stamped part out, checked, delivered) by scrolling through it, and leave knowing three things: **what BMI makes, how well it is controlled, and how to ask for a quote.**

The site reads like an industrial annual report brought to life, with real machines, real parts and real numbers. Every animation explains something; none is decoration.

## 3. Goals and Non-Goals

### Goals
- Present BMI's capabilities and evidence: 32 stamping presses (30–360 T), forming, welding (including robots), in-house tooling, CMM-backed quality control, ISO 9001:2015 and SNI. Every page exists in both Indonesian and English.
- Deliver a scroll-driven homepage and a few key pinned scenes that work smoothly on mid-range phones, with a full static fallback for reduced-motion users.
- Let **BMI staff update content** (products, numbers, certificates, customers, text) without a developer.
- Make "Request a Quotation" and the phone line reachable from every page.
- Keep existing search traffic by 301-redirecting every old WordPress URL.

### Non-goals for v1
- Conveyor and pipe-racking pages.
- Customer logos and OEM brand imagery (customer names as text only).
- Animation on every page. Inner pages use light reveals only, outside the key scenes.
- News, careers, online ordering and pricing.

## 4. Target Users and Core Jobs

| User | What they need to confirm | Where |
|---|---|---|
| Procurement / sourcing (tier-1, OEM groups) | Legitimate, stable supplier? Capacity, certifications, existing customers, location | Home, Company, Quality, Contact |
| Product / manufacturing engineer | Press tonnage range, progressive/tandem lines, forming, welding, tapping, tooling capability | Facilities, Products |
| QA / supplier auditor | ISO certificate number and validity, QC flow, measuring equipment (CMM, arm, projector) | Company › Quality, Facilities › Measuring & QC |
| Existing customer | Official contact details and the company profile PDF | Footer, Contact |

**Success condition:** a qualified visitor finds capability evidence and the RFQ path within 2 minutes on mobile.

## 5. Source of Truth and Company Fact Sheet

### 5.1 Source order
1. **Official certificates:** the ISO certificate and the BSN SPPT-SNI letter. They decide the legal name and address.
2. **Latest company profile PDF:** company facts, machines, processes, products and customers.
3. **Current website:** section structure, quality policy wording and history narrative.
4. **Management confirmation:** resolves every item in §5.3 before publishing.

### 5.2 Fact sheet (draft)

| Fact | Value | Source |
|---|---|---|
| Legal name | PT Bintang Matrix Indonesia | Certificates |
| Tagline | "Bringing Future With Quality & Innovation" | PDF p1, website |
| Established | 2005 (website: 26 April 2005, domestic investment / PMDN) | PDF p2, website History |
| Employees | ± 120 | PDF p2–3, website |
| Address | Jl. Madrasah No. 96, RT 003/RW 003, Kel. Ciketing Udik, Kec. Bantar Gebang, Kota Bekasi, Jawa Barat **17153** | ISO cert, SNI letter, PDF p3; confirmed by management |
| Site | **1.4 ha (14,000 m²)**, 4 buildings (Bld #1–#4). Replaces the PDF's "10,000 sqm" | Management, 2026-12-10; PDF p5 |
| Hours | Mon–Fri 08:00–16:00, Sat 08:00–13:00 | Website |
| Main phone | +62 21 8260 7603 | Management |
| Email (display and RFQ) | robs_sst@bintangmatrixindonesia.com | Management |
| Group *(internal only, not on the website)* | One management with **PT Bintang Kinerja Pratama (BKP)**, at the same address | Management; BKP software licenses (PDF p42–43) |
| Process flow | Material → Stamping → Welding / Spot Welding / Tapping → Final Check → Delivery (Material, WIP and Finished-Goods warehouses) | PDF p4 |
| Production machines | Stamping 32 · Forming & CNC forming 12 · Welding 12 · Tapping 9 · Handlebar (stang) 6 · Sorting 1 | PDF p6; management |
| Workshop machines | CNC 2 · Wire cut 2 · Milling 5 · Grinding 6 | PDF p6 |
| Support | Forklift 2 · Screw compressor 4 · Genset 1 · Delivery truck 6 | PDF p6 |
| Stamping by capacity | 30T×1 · 45T×2 · 55T×1 · 60T×2 · 80T×3 · 110T×9 · 150T×2 · 200T×10 · 300T×1 · 360T×1 (= 32) | PDF p7 |
| Forming | Forming and CNC forming: **12 machines in total** (publish the total only; the PDF's capacity breakdown is incomplete); wire-forming line | PDF p11–13; management |
| Handlebar line | Vehicle handlebars (*stang*) produced in-house: 6 machines | PDF p6; management |
| Welding | MIG manual 1 · MIG robot 1 · Spot 35 kVA 3 (+1) · Spot 50 kVA 2 · TIG manual 2 · TIG robot 2 (= 12) | PDF p14 |
| Tooling | Engineering and die design; CNC machining centre (460×1116 mm, 550×1020 mm); surface grinding (Mitsui, Kuroda, Proth, Kent, Hitachi, Okamoto); wire cut (AG600L, Fanuc) | PDF p31–34 |
| Measuring / QC | CMM, Hexagon portable measuring arm, profile projector, height gauge, micrometer, dial indicator, caliper; inspection line; inspection jigs and fixtures | PDF p19–25 |
| Products | Vehicle, electrical and household parts; small and medium spare parts; sub-assy parts; strip and wire parts; dies; jigs and fixtures; food tray | PDF p2, p10, p29–30 |
| ISO 9001:2015 | Cert. no. **QEC27785**, SAI Global (JAS-ANZ / KAN). First certified 8 Jul 2010; current issue 11 Jul 2024; **expires 20 Jun 2027**. Scope: metal stamping and supporting processes for mechanical components of automotive and electronic, including manufacturing of dies and tools | PDF p40 |
| SNI 9369:2025 | Food tray ("wadah bersekat dari baja tahan karat untuk makanan"), brand **BMI**. SPPT-SNI no. **1 00925 1 102025**; LSPro PT Solusi Sertifikasi Nasional Indonesia; **valid until 26 Oct 2029** | PDF p41 |
| Direct customers (names only) | PT Yutaka Manufacturing Indonesia · PT Toyota Boshoku Indonesia · PT Panasonic Manufacturing Indonesia · PT Metindo Erasakti · PT Velasto Indonesia · PT Padma Soode Indonesia · PT Menara Terus Makmur · PT IRC Inoac Indonesia | PDF p44 |
| Industries served | Automotive (car), motorcycle, electrical, household / kitchen equipment | PDF p29–30 |
| Quality policy | 5 points: meet requirements and customer service; competitive quality; pollution control; zero-accident safety; legal compliance | Website "Company Quality Policy" |

### 5.3 Conflicts to resolve before publishing

| # | Conflict | Status / decision |
|---|---|---|
| C1 | Postal code: **17153** (PDF, ISO, SNI) vs 17310 (website) | ✅ **Resolved:** 17153 |
| C2 | Area: "10,000 sqm" (PDF layout) vs building "3,000 m²" (website history) | ✅ **Resolved:** site area **1.4 ha (14,000 m²)**. Publish a building area only if one is confirmed |
| C3 | Phone lines: PDF lists 82610166, 82610167, 82607603, 82622884, 82621065 (+ "826 10177" on the cover); the website shows 3 | ✅ **Resolved:** publish **+62 21 8260 7603** as the main line |
| C4 | Forming: total 12 vs breakdown 9 + 1 | ✅ **Resolved:** forming + CNC forming = **12**; publish the total only |
| C5 | CNC machining centre: 2 (p6) vs "Total 3" (p32) | ✅ **Decided:** **2**. The p6 summary table and the two machines listed on p32 both say 2 |
| C6 | "Stang 6": meaning unclear | ✅ **Resolved:** *stang* = vehicle handlebar, a BMI product; 6 machines (EN: "handlebar line") |
| C7 | Emails: robs_sst@…com, robs_sst@bintangmatrix.co.id, robs_sst@yahoo.com | ✅ **Resolved:** **robs_sst@bintangmatrixindonesia.com** for display and RFQ; the Yahoo and `.co.id` addresses are not published |
| C8 | The PDF lists two website addresses | ✅ **Resolved:** the website is **bintangmatrixindonesia.com** only |
| C9 | Software license certificates (GstarCAD, SolidWorks, Mastercam, CATIA) are issued to **PT Bintang Kinerja Pratama** and dated 2015–2017 | ✅ **Decided:** BKP and BMI are under one management, but the certificates are BKP's, so they are **not shown as BMI certifications**. Optional line "Engineering software used: SolidWorks, CATIA, Mastercam, GstarCAD", only if the licenses are current |
| C10 | Contact person (name in PDF) | ✅ **Resolved:** not published |
| C11 | Shared address with BKP | ✅ **Resolved:** no wording about a shared site or group on the website. Facts are presented as BMI's |

## 6. Information Architecture

### 6.1 Navigation

The navigation mirrors bintangmatrixindonesia.com (Home · Products · Facilities · Company · Contact Us), so returning customers recognise it. Thin pages are merged.

`Home` · `Company ▾` · `Facilities ▾` · `Products ▾` · `Contact` · **[Request a Quotation]** · `ID | EN`

### 6.2 Sitemap, URLs and redirects
`{lang}` is `id` or `en`; the slugs are the same in both languages. The root `/` sends visitors to `/id/` with a 302.

| Group | Page | URL | Old WordPress URL (→ 301) |
|---|---|---|---|
| — | Home | `/{lang}/` | `/` |
| Company | About & Company Outline | `/{lang}/company` | `/about-us/`, `/company-profile/` |
| | History | `/{lang}/company/history` | `/history/` |
| | Quality Policy & Certifications | `/{lang}/company/quality` | `/vision-mission/` |
| Facilities | Overview | `/{lang}/facilities` | `/facilities/` |
| | Production Lines (stamping, forming, wire forming, welding, tapping) | `/{lang}/facilities/production-lines` | `/production-lines-and-services/`, `/production-facilities/` |
| | Tooling & Engineering (dies, jigs, fixtures) | `/{lang}/facilities/tooling-engineering` | `/engineering-design-and-facilities/` |
| | Measuring & Quality Control | `/{lang}/facilities/quality-control` | `/measuring-equipments/` |
| | Plant & Support (layout, warehouses, logistics) | `/{lang}/facilities/plant-support` | `/production-lines-and-facilities/` |
| Products | Overview (category filter) | `/{lang}/products` | `/products/` |
| | Category pages | `/{lang}/products/[category]` | — |
| | Dies, Jigs & Fixtures | `/{lang}/products/dies-jigs-fixtures` | — |
| — | Contact / RFQ | `/{lang}/contact` | `/contact-us/` |
| — | Privacy Policy | `/{lang}/privacy` | — |
| — | Company profile PDF | `/files/company-profile-bmi.pdf` | `/wp-content/uploads/2022/01/Company-Profile.pdf` |

**Product categories (proposal; confirm in Phase 1):**
- Automotive Parts
- Motorcycle Parts (including handlebars)
- Electrical Parts
- Sub-Assy (Welded) Parts
- Strip & Wire Forming Parts
- Food Tray
- Dies, Jigs & Fixtures

The website's "Spareparts" and "Layout/Skeletons" galleries are re-filed into these categories. "Small/medium spare parts" becomes a size attribute, not a category.

### 6.3 Footer
Company name and short description · address with a map link · phone and email · hours · quick links · ISO 9001:2015 and SNI badges (linking to Quality) · Download Company Profile (PDF) · Privacy Policy · © year.

### 6.4 Global CTAs
1. **Request a Quotation:** header button. On product pages it opens the contact form with the product prefilled.
2. **Call:** a `tel:` link to +62 21 8260 7603, always visible in the mobile header.
3. **Download Company Profile (PDF):** tracked event.

## 7. Page Requirements

Section order is based on the current website, upgraded with the PDF's richer content. 🎬 marks a **pinned, scroll-scrubbed scene** (spec in §8). All other sections use light reveals.

### 7.1 Home (full scroll story)
1. 🎬 **H1 Hero:** real press-floor photo; the frame opens from an inset to full-bleed as you scroll; headline plus the tagline "Bringing Future With Quality & Innovation".
2. 🎬 **H2 Proof in numbers:** Since 2005 · ±120 people · 1.4 ha site · 32 stamping presses, 30–360 T. The numbers count with scroll progress and count back when scrolling up.
3. 🎬 **H3 From Coil to Delivery** *(signature scene)*: a horizontal track of the 5 process stations (Material → Stamping → Welding/Tapping → Final Check → Delivery) with an SVG line that draws itself and a coil that unrolls with scroll.
4. 🎬 **H4 Capabilities stack:** 5 panels stack over each other: Stamping (progressive, tandem, manual) · Forming and wire forming · Welding (MIG/TIG, manual and robot, spot) · Tapping and sub-assy · In-house dies, jigs and fixtures. Each panel links to its Facilities page.
5. 🎬 **H5 Quality you can measure:** a photo sequence (CMM → Hexagon arm → inspection line) cross-fades with scroll; ISO 9001:2015 and SNI badges appear.
6. 🎬 **H6 3D part:** the `.glb` part that BMI supplies rotates (and, if it has separate pieces, separates into them) with scroll (§8.6). Fallback: a photo of the part.
7. **H7 Trusted by:** direct customer names in large type that move horizontally *with* scroll (scroll-linked, not a looping marquee). Text only.
8. **H8 CTA band:** RFQ · Call · Download PDF.

### 7.2 Company › About & Company Outline
Overview, rewritten from the PDF's "Company History" and "Current Company Profile" · motto · company outline table (legal name, address, employees, hours, certifications) · location and site summary (1.4 ha, 4 buildings) · link to the PDF. No contact-person name and no group or sister-company wording.

### 7.3 Company › History
A vertical timeline:
- **2005:** founded.
- **8 Jul 2010:** ISO 9001 first certified.
- **2018:** transition to ISO 9001:2015.
- **2024:** ISO recertified.
- **2025:** SNI 9369:2025 for the food tray.
- Other milestones from the website's "Sejarah Perusahaan" narrative.

Light reveals only.

### 7.4 Company › Quality Policy & Certifications
The 5-point quality policy · certificates (the business process map from PDF p39 is not shown):
- **ISO 9001:2015:** QEC27785, valid to 20 Jun 2027, with a scope statement.
- **SNI 9369:2025:** food tray, valid to 26 Oct 2029.

Each certificate gets a thumbnail and a PDF/image and links to Measuring & QC.

### 7.5 Facilities › Overview
Intro plus four cards (Production Lines, Tooling & Engineering, Measuring & QC, Plant & Support) and the machine summary table (production, workshop, support).

### 7.6 Facilities › Production Lines
- 🎬 **F1 Press tonnage:** while the section is pinned, a bar for each capacity class (30T → 360T) grows with scroll, labelled with its machine count.
- Then one section per line: progressive stamping (uncoiler → feeder → press → progressive die), tandem and manual stamping, forming and CNC forming, wire forming, welding (MIG/TIG manual and robot, spot), tapping, **handlebar (stang) line** (6 machines). Each section has photos, a capacity table and example parts.

### 7.7 Facilities › Tooling & Engineering
- 🎬 **F2 Strip to part:** a progressive-die strip image (PDF p9). Each die station is highlighted in turn as you scroll, ending on the finished part.
- Then: engineering and die design, CNC machining centre, surface grinding, wire cut, and the jigs and fixtures that BMI builds. This page is the main evidence for the **Dies, Jigs & Fixtures** business line.

### 7.8 Facilities › Measuring & Quality Control
QC department · CMM · Hexagon portable arm · profile projector and hand gauges · inspection line · inspection jigs and fixtures. This page reuses the H5 scene as a short variant.

### 7.9 Facilities › Plant & Support
Site layout (4 buildings, redrawn simply; no sensitive floor-plan detail) · warehouses (material, WIP, finished goods) · logistics (6 delivery trucks, forklifts) · utilities (compressors, genset).

### 7.10 Products › Overview and category pages
- **Overview:** a category grid with a filter.
- **Category page:** an intro, then a gallery of parts (name, material grade and thickness, e.g. "Clutch Cover · SPH440 · t 4.5 mm") with a lightbox.
- RFQ CTA prefilled with the category.
- No individual pages for parts (they would be thin content).
- The Food Tray category page is an ordinary category page, plus the SNI 9369:2025 badge linking to Quality.

### 7.11 Products › Dies, Jigs & Fixtures
Make-to-order tooling: progressive and single dies, inspection jigs, welding fixtures. Covers the process (design → machining → tryout → maintenance), with photos and a link to Tooling & Engineering.

### 7.12 Contact / RFQ
RFQ form (§13.2) · phone and email · address, a map facade (click to load) and directions · business hours.

### 7.13 Privacy Policy
Required for the RFQ form under UU PDP No. 27/2022.

## 8. Scroll-Driven Experience

### 8.1 Definition
- **Pinned scene:** a section stays fixed (sticky) in the viewport while the user scrolls a set distance, and its content animates during that distance.
- **Scrubbing:** animation progress = scroll progress through the scene (0 → 1). Scrolling down plays it forward, scrolling up plays it backward, and stopping freezes it. **There are no time-based autoplay animations inside scenes.**

### 8.2 Scene catalogue

| ID | Page | Pin length (desktop) | Mobile (< 1024 px) | Reduced motion |
|---|---|---|---|---|
| H1 Hero | Home | 60vh (sticky) | short scrub, no pin | static hero |
| H2 Numbers | Home | 50vh (sticky) | scrub without pin | final numbers shown |
| H3 Coil to Delivery | Home | 300vh (horizontal) | horizontal too; the heading scrolls past, then the track is held for 250vh. Screens under 520 px tall (phones in landscape): vertical stepper | static 5-step list |
| H4 Capabilities stack | Home | sticky cards (CSS), about 3 screens | sticky cards (CSS); under 560 px tall: list | normal stacked list |
| H5 Quality sequence | Home, Measuring & QC | about 210vh: the photo frame sticks beside the steps | the photo frame sticks at the top, the steps scroll under it | 3 static images |
| H6 3D part | Home | 70vh (sticky) | 3D, 70vh (sticky); poster without WebGL or with Save-Data | poster image |
| F1 Press tonnage | Production Lines | 150vh | scrub without pin | static bar chart |
| F2 Strip to part | Tooling & Engineering | 200vh | scrub without pin | annotated static image |

"Desktop" means at least 1024 px wide. H3 on phones: horizontal, at the client's request; approved on 2026-12-11 after testing on a phone. The vertical stepper is still used for short screens and reduced motion.

**Scroll-length budget:**
- Home: 13 viewport heights or less on desktop.
- Pinned scenes: 2 or fewer per inner page.
- A small progress indicator and "skip" anchors let users jump past long scenes.

### 8.3 Motion rules

These replace the "subtle motion only" rule of the earlier BMI PRD:

- **No scroll-jacking.** Native scroll speed and direction are kept; there is no wheel or touch interception and no forced snapping.
- **No autoplay inside scenes.** Hover and focus micro-interactions (150–250 ms) are allowed outside scenes.
- **Content first:**
  - All text lives in the DOM in reading order and is fully readable with JS disabled.
  - The initial hidden states are applied only when JS has loaded (`html.js` class).
- **Never animate the LCP element in from opacity 0.** The hero image is visible on first paint.
- **Transforms and opacity only:** no animating layout properties (width, top, height) during scroll.
- **Reduced motion:** with `prefers-reduced-motion: reduce`, there is no pinning or scrubbing and the static layout of every scene appears. There is no autoplay anywhere.
- **Interactive elements** (links, CTAs) inside scenes are never fully hidden, and keyboard focus scrolls the scene to a state where the element is visible.

### 8.4 Technology
- **GSAP 3.15 + ScrollTrigger** for pinned and scrubbed scenes:
  - `pin`, `scrub: 0.5–1` (light smoothing that still follows scroll exactly).
  - `gsap.matchMedia()` for desktop, mobile and reduced-motion variants.
  - Free under GSAP's standard "no charge" license.
- **CSS `position: sticky`** where a simple sticky layout is enough (H4 cards).
- **CSS scroll-driven animations** (`animation-timeline: view()`) for light reveals on inner pages. This is progressive enhancement: browsers without support just show the content.
- **No smooth-scroll library (Lenis) by default.** Native scroll keeps find-in-page, anchors and accessibility intact. Revisit only if real-device tests show jitter.
- **No Astro `<ClientRouter />`** (view transitions). Full page loads keep ScrollTrigger setup simple. If it is ever added, scenes must be killed and re-created on `astro:page-load`.
- **Scene scripts** live in `<script>` tags inside each scene component. Astro bundles them, and they load only on pages that include the scene.

```js
// Pattern every scene follows (sketch)
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

gsap.matchMedia().add({
  desktop: '(min-width: 1024px) and (prefers-reduced-motion: no-preference)',
  mobile: '(max-width: 1023px) and (prefers-reduced-motion: no-preference)',
}, ({ conditions }) => {
  gsap.timeline({
    scrollTrigger: {
      trigger: '#coil-to-delivery',
      start: 'top top',
      end: conditions.desktop ? '+=300%' : '+=150%',
      pin: conditions.desktop,
      scrub: 0.6,
    },
  })
    .to('#coil-to-delivery .track', { xPercent: conditions.desktop ? -80 : 0, ease: 'none' })
    .to('#coil-to-delivery .flow-line', { strokeDashoffset: 0, ease: 'none' }, 0);
});
// Reduced motion matches no condition, so nothing animates and the static layout stays.
```

### 8.5 Performance budget (scroll pages)
- **JS on Home** (GSAP + ScrollTrigger + scene code): **≤ 90 KB gzip**, excluding the 3D chunk.
- **The 3D chunk** (three.js + model) is loaded with dynamic `import()` only when the scene is about 1 viewport away.
- **Smoothness:** scroll stays at 60 fps on a mid-range Android phone; no long tasks over 50 ms while scrolling (Chrome Performance panel).
- **Layout:** pin spacing is computed before images settle (reserved aspect ratios), then `ScrollTrigger.refresh()` runs after fonts and images load. No CLS from pinning.
- **Mobile viewport:** use `svh` units for pinned heights and `ScrollTrigger.config({ ignoreMobileResize: true })` against address-bar resize jumps.

### 8.6 3D models (`.glb`)

Yes, `.glb` (binary glTF) is the right format.

- **Model:** `t_bracket_05.stp` (T-bracket, supplied by BMI as STEP). It is converted STEP → `.glb` in Phase 0 with an OpenCASCADE-based converter (e.g. the `cascadio` Python package), then optimized. The STEP file has no colours, so the steel material is set in code. It must be a part BMI is allowed to show publicly.
- **Pipeline:** CAD (SolidWorks/CATIA) → STEP → Blender (clean up, reduce polygons, PBR stainless material, separate meshes for parts that move, metre scale) → `.glb` → optimize with `npx @gltf-transform/cli optimize in.glb out.glb --compress meshopt --texture-compress webp`.
- **Budget per model:** ≤ 1.5 MB, ≤ 50k triangles, textures ≤ 1024 px.
- **Runtime:**
  - three.js `GLTFLoader` + `MeshoptDecoder`, lit with `RoomEnvironment` (no HDR download) for realistic steel reflections.
  - Scroll progress drives rotation (and separation, if the model has separate pieces).
- **Fallbacks:** a poster render (AVIF) appears first, and is the only thing shown for reduced motion, missing WebGL, `Save-Data` and small screens. 3D on mobile is enabled after a real-device test.
- **Ownership:** models are developer-managed (in the repo), not uploaded by staff. Staff can swap the poster image and the text around the scene.
- **What BMI delivers:** a raw `.glb` export is enough; optimization happens in the project. Requirements:
  - Pieces that should move apart are **separate objects**. Not required if a simple rotation is enough.
  - Real-world scale, with the origin at the centre.
  - Due by the **end of Phase 2** (for the H6 storyboard). Phase 0 uses a placeholder model.

## 9. Bilingual Strategy (ID + EN)

- **Routing:**
  - Astro i18n: `locales: ['id','en']`, `defaultLocale: 'id'`, `prefixDefaultLocale: true`.
  - Pages under `src/pages/[lang]/…` with the same slugs in both languages.
  - The language switcher keeps the equivalent page.
- **Where translations live:**
  - **UI strings** go in a typed dictionary (`src/i18n/ui.ts`).
  - **CMS content** goes in one entry with paired `{ id, en }` fields. Numbers, images and specs are entered once.
- **Workflow:**
  1. Write the Indonesian text first from the approved facts.
  2. Translate to English using a glossary (`docs/glossary.md`, e.g. *cetakan → die*, *las titik → spot welding*, *tapping ulir → thread tapping*, *stang → handlebar*, *gudang barang jadi → finished-goods warehouse*).
  3. A fluent reviewer checks the English.
- **Gates:**
  - Keystatic requires both languages before an entry can be saved.
  - The zod schema fails the build if a translation is missing.
- **Default language:** Indonesian (confirmed).

## 10. Content Model (Keystatic) and Staff Editing

### 10.1 Editing mode
- **Keystatic Cloud (`storage: { kind: 'cloud' }`):**
  - Staff log in at `/keystatic` **without GitHub accounts**.
  - Free for up to 3 users per team; Pro from US$10/month (+US$5/user beyond 3).
- **Publishing:** every save commits to the GitHub repo, and Vercel rebuilds. Changes go live in about 1–2 minutes.
- **Rollback:** reverting the commit in Git. The developer keeps a `CHANGELOG.md` and stable checkpoints, as in bkp.
- **Editors:** 1–2 staff, which fits the free tier.
- **Limitation:** Keystatic has no per-field roles; every editor can edit everything.

### 10.2 Scene-safe content (the CMS cannot break an animation)
Scroll scenes depend on fixed structure, so each scene's content is a **fixed-slot singleton**:
- **Item counts are fixed** by validation (e.g. exactly 5 process steps, exactly 4 numbers, 3–6 capability panels).
- **Text has length limits** (e.g. scene headline ≤ 60 characters, step text ≤ 140) so layouts can't overflow mid-animation.
- **Images:** required alt text in both languages, a recommended aspect ratio per slot and a size guide (JPEG ≤ 2 MB, ≥ 2000 px wide). Astro produces AVIF/WebP.
- **Scene timing, order and motion** live in code; staff edit only words, numbers and images.

### 10.3 Singletons

| Singleton | Key fields (`⟨t⟩` = ID+EN pair) |
|---|---|
| `site` | legal name, tagline⟨t⟩, logo, main phone, display email, address, map URL, hours⟨t⟩, company profile PDF, default SEO⟨t⟩, OG image |
| `homeScenes` | H1 hero (headline⟨t⟩, image) · H2 numbers ×4 (value, suffix, label⟨t⟩) · H4 panels 3–6 (title⟨t⟩, text⟨t⟩, image, link) · H5 images ×3 (image, caption⟨t⟩) · H6 3D-part copy⟨t⟩ + poster · H8 CTA⟨t⟩ |
| `processFlow` | exactly 5 steps: title⟨t⟩, text⟨t⟩, image (used by H3) |
| `companyOutline` | overview⟨rich t⟩, motto⟨t⟩, outline rows (label⟨t⟩, value) |
| `history` | milestones[] (date, title⟨t⟩, text⟨t⟩, image) |
| `qualityPolicy` | intro⟨t⟩, points ×5⟨t⟩ |
| `contactPage` | intro⟨t⟩, product-interest options |
| `privacy` | body⟨rich t⟩, last updated |

### 10.4 Collections

| Collection | Key fields |
|---|---|
| `productCategories` | name⟨t⟩, slug, intro⟨t⟩, cover image, order |
| `parts` | name⟨t⟩, category, material grade, thickness, size class (small/medium), image, featured, order |
| `productionLines` | name⟨t⟩, slug, description⟨t⟩, machines[] (capacity label, count), photos[], example parts (relationship) |
| `equipment` | name⟨t⟩, group (workshop / measuring / support), brand, spec, count, image |
| `certifications` | name, standard, certificate no., issuing/certification body, issued, **valid until**, scope⟨t⟩, image, PDF |
| `customers` | name, industry, **approved for display**, order (no logo field in v1) |

**Build checks:**
- The build warns when a certificate is past `valid until` or less than 60 days away. The ISO certificate expires 20 Jun 2027, so the warning will start in Apr 2027.
- Customers are hidden unless `approved = true`.
- The machine summary totals are computed from `productionLines`/`equipment`, so the headline numbers can't disagree with the tables (this prevents C4/C5-type errors).

### 10.5 Field helpers and images
Use the `t()` / `tRich()` helpers from v0.1 (paired text, or `fields.markdoc.inline`, required in both languages).

Images go in `src/assets/images/<collection>`, set with `fields.image({ directory: 'src/assets/images/…', publicPath: '@assets/images/…/' })`. This needs the `@assets/*` tsconfig alias and the zod `image()` helper.

## 11. Visual Direction — "Precision in Motion"

This evolves the earlier "Quiet Precision" concept: the same calm, engineered look, now telling the process through scroll.

- **Palette.** BMI green was sampled from the logo in the PDF (≈ `#007030`–`#007038`) and matches `#047235`, used in the previous BMI build. Contrast ratios are WCAG 2.x.

  | Token | Hex | Role | Contrast |
  |---|---|---|---|
  | `brand` | `#047235` | Primary buttons, links, active states on light backgrounds | 6.1:1 on white (AA) |
  | `brand-dark` | `#035a28` | Hover/pressed state of `brand` | 8.4:1 on white (AAA) |
  | `brand-light` | `#06a34c` | Green accents and text **on dark** scene backgrounds | 5.8:1 on `graphite` (AA) |
  | `graphite` | `#0a0f0d` | Background of pinned scroll scenes, footer | `paper` text on it 17:1 |
  | `graphite-2` | `#111814` | Panels and cards on dark | — |
  | `paper` | `#f5f3ee` | Warm off-white reading surfaces (tables, text pages) | — |
  | `ink` | `#16181a` | Body text on light | 16:1 on `paper` (AAA) |
  | `amber` | `#f0a500` | Technical highlight, sparingly: numbers, scroll progress, process labels | 9.3:1 on `graphite`; **never as text on light** (2.1:1) |

  The PDF's title green (`#008000`) is not the logo colour. Don't use it.

  **Approved 2026-12-10** from the colour preview (palette, dark scene and light table): https://claude.ai/artifact/5bdb863g3vuZvbaiTB9ZxN. Photo text on dark scenes sits under a `graphite` overlay of at least 72 % opacity, so grey text stays readable over bright parts of the photo.
- **Typography:** IBM Plex Sans (text, headings) and IBM Plex Mono (labels, specs, numbers), self-hosted; tabular numerals for counts, tonnage and specs. This pairing was used in the approved preview and can still be swapped before Phase 2.
- **Scenes on dark, reading on light:** pinned scenes use graphite full-bleed photography; data and tables sit on light surfaces.
- **Real imagery only:** BMI's own factory, machines, parts and people. No stock or AI-generated factory images.
- **Launch photos:**
  - Use the existing photos: images extracted from the PDF at their native resolution, plus the old website's images.
  - Many are low resolution, so the design must tolerate that: contained image sizes, a consistent colour treatment, and no full-bleed use of small images.
  - A new photo shoot comes **after launch** (Appendix B). Staff can then swap images in the CMS.
- **Anti-AI-slop rules** (carried over): no purple-blue gradients, glassmorphism stacks, floating blobs, vague "innovation" copy, fake logos, or carousels as the main way to show capabilities.
- **Storyboard before build:** each 🎬 scene gets keyframes at 0 / 25 / 50 / 75 / 100 % progress, approved in Phase 2.

## 12. Technical Architecture

### 12.1 Stack (versions checked 2026-12-10)

| Layer | Choice |
|---|---|
| Framework | Astro 7.4 (static output; Node ≥ 22.23; local Node 24.12 ✓) |
| Styling | Tailwind CSS 4.3 via `@tailwindcss/vite` (`@theme` tokens) |
| CMS | Keystatic (`@keystatic/core` 0.6.10, `@keystatic/astro` 6.0.0, cloud mode) + `@astrojs/react` (admin UI only) |
| Scroll animation | GSAP 3.15 + ScrollTrigger; CSS sticky and scroll-driven animations for light reveals |
| 3D (optional) | three.js 0.187 (GLTFLoader + Meshopt), lazy-loaded |
| Content read layer | Astro content collections (`glob()` + zod) over Keystatic YAML |
| Forms | Astro Action (on demand) + Resend + Cloudflare Turnstile + honeypot |
| SEO | `@astrojs/sitemap` with `i18n`; hreflang/canonical/JSON-LD in `<SeoHead>` |
| Hosting | Vercel Pro with `@astrojs/vercel` |

### 12.2 Rendering
- All public pages are prerendered.
- On-demand routes: Keystatic's `/keystatic` and `/api/keystatic` (injected with `prerender: false`) and the RFQ action.

### 12.3 Project structure (additions to v0.1)

```text
src/
├─ components/scenes/       HeroScene, NumbersScene, CoilToDelivery, CapabilityStack,
│                           QualitySequence, Part3D, PressTonnage, StripToPart
├─ lib/motion/              gsap setup, matchMedia presets, refresh-on-load helper
├─ lib/three/               lazy viewer: loader, RoomEnvironment, scroll-to-rotation mapping
public/
├─ models/part.glb          optimized model (developer-managed)
└─ files/                   company-profile-bmi.pdf, certificates
```

### 12.4 Astro 7 gotchas
- `compressHTML: 'jsx'` collapses whitespace between inline elements; use `{" "}` where needed.
- The Rust compiler rejects invalid HTML nesting.
- `src/fetch.ts` is a reserved filename.

### 12.5 Hosting, domain and cost
- **Hosting:** Vercel Pro (US$20 per developer seat per month, including US$20 of usage credit), for commercial use with Keystatic Cloud and the RFQ function.
- **Domain:** `bintangmatrixindonesia.com`.
- **DNS cutover:** **leave the MX/email records unchanged.**
- **Old WordPress URLs:** 301 redirects via `vercel.json` (§6.2).

### 12.6 Security
- HSTS, `nosniff`, a strict `Referrer-Policy`, `Permissions-Policy` and `frame-ancestors 'none'`.
- A CSP with no third-party script CDNs (GSAP and three.js are bundled, fonts self-hosted).
- RFQ: server-side zod validation, Turnstile, rate limiting, file allow-list, and no attachments stored on the server.
- Secrets in Vercel env vars: `RESEND_API_KEY`, `RFQ_TO_EMAIL`, `TURNSTILE_SECRET`, Keystatic Cloud config.

## 13. Functional Requirements

### 13.1 Navigation
- Sticky header that condenses on scroll and hides only when outside pinned scenes.
- Mobile drawer, active state, breadcrumbs on inner pages.
- Skip link, language switcher, and `<html lang>` per page.

### 13.2 RFQ form
- **Required fields:** name, company, work email, phone, product interest (category list), message, consent checkbox (Privacy Policy).
- **Optional fields:** part name or drawing number, material, estimated quantity per month, target start date, one attachment (PDF/DWG/DXF/STEP/JPG/PNG, **≤ 4 MB**, Vercel's 4.5 MB request limit).
- **On submit:** email to **robs_sst@bintangmatrixindonesia.com** plus an optional backup recipient, with reply-to set to the visitor; auto-reply in the visitor's language; success state that shows the phone number for urgent follow-up.

### 13.3 Other
- No floating buttons over the page, so nothing covers scene content. "Call" and "Request a Quotation" live in the header.
- `tel:`/`mailto:` links.
- The PDF download fires an event.

## 14. Non-Functional Requirements
- **Core Web Vitals (mobile, 4G):** LCP < 2.5 s · CLS < 0.1 · INP < 200 ms. Lighthouse ≥ 90 on Performance, Accessibility, Best Practices and SEO for every template, *including Home with scenes*.
- **Scroll smoothness:** 60 fps target on a mid-range Android phone and an iPhone; tested on real devices, not only in emulation.
- **Accessibility:**
  - WCAG 2.2 AA basics.
  - Reduced-motion static layouts.
  - Keyboard access to every CTA inside scenes.
  - Content readable with JS off.
- **Browsers:** the last 2 versions of Chrome, Edge, Safari and Firefox; Android Chrome; iOS Safari. Widths 360 / 768 / 1024 / 1440 px.
- **Privacy (UU PDP No. 27/2022):** privacy notice, consent, stated retention, and cookieless analytics (so no consent banner is needed).

## 15. SEO Requirements
- Unique titles and descriptions per page per language. Self-referencing canonicals. Reciprocal `id`/`en`/`x-default` hreflang in the head and the sitemap.
- **301 map for every old WordPress URL and the old PDF URL** (§6.2). Afterwards, check Search Console for 404s for 4 weeks.
- JSON-LD:
  - `Organization` (legal name, logo, address, contactPoint) and `WebSite`.
  - `BreadcrumbList` on inner pages.
  - No `Product` markup with fake offers or reviews.
- Scenes don't hide content from crawlers: all text is in the HTML.
- **Google Business Profile** for the Bantar Gebang factory.
- **Keyword themes** (validate in Phase 1):
  - *pabrik metal stamping Bekasi*, *jasa stamping part*, *pembuatan dies stamping*, *jig dan fixture*, *food tray stainless SNI*.
  - *metal stamping manufacturer Indonesia*, *progressive die stamping Bekasi*, *automotive stamping parts supplier*.

## 16. Analytics and Success Metrics
- **What analytics is:** a visitor counter that reports how many people visit, which pages they read, where they come from (Google, direct, other sites) and how many submit the RFQ form.
- **Tools:**
  - **Vercel Web Analytics:** built into the hosting, no cookies, so no consent banner.
  - **Google Search Console:** free; shows which Google searches bring visitors.
- **Events:** `rfq_submit`, `phone_click`, `email_click`, `profile_pdf_download`, `language_switch`, `scene_complete` (per 🎬 scene, to see whether long scenes are abandoned).
- **KPIs:**
  - Qualified RFQs per month.
  - Phone clicks.
  - Organic clicks per locale.
  - Old-URL 404s at 0.
  - Scene completion rate ≥ 60 %.

## 17. Delivery Phases

| Phase | Duration | Output |
|---|---|---|
| **0 — Setup and spikes** | 3–4 days | Scaffold the stack; prove: ① `[lang]` routing; ② the `t()` helpers through zod; ③ Keystatic **Cloud** login and save → Vercel rebuild; ④ **one full 🎬 scene (H3)** with desktop, mobile and reduced-motion variants, measured on a real Android phone; ⑤ `.glb` load test with a placeholder model |
| **1 — Content and source lock** | 1–2 weeks (parallel) | Management sign-off on the fact sheet (§5.2); content register; glossary; ID copy → EN; collect existing photos (PDF images at native resolution, old website images); receive the `.glb` from BMI |
| **2 — Design and motion storyboard** | 1–1.5 weeks | Tokens; wireframes (Home, one Facilities page, Products); **scene storyboards** (keyframes at 0/25/50/75/100 %); approval |
| **3 — Build** | 3–4 weeks | Components, pages in both locales, all 8 scenes, CMS schemas with slot limits, RFQ, SEO, redirects, analytics |
| **4 — QA and launch** | ~1 week | QA matrix (§18), device tests, bilingual proofreading, staff training on Keystatic Cloud plus a 1-page editing guide, DNS cutover, Search Console, Google Business Profile |
| **5 — Post-launch** | ongoing | Photo shoot (Appendix B) and image swap via the CMS; 404 and redirect monitoring; scene analytics review after 4 weeks; certificate-expiry reminders |

**Estimated total: about 7–9 weeks.** Critical path: the scroll scenes (Phase 0 device test, Phase 2 storyboards). The photo shoot comes after launch (Phase 5).

### Phase 0 results (2026-12-10)

| Spike | Result |
|---|---|
| Scaffold | ✅ Astro 7.4.14, Tailwind 4.3.5, React 19, `@astrojs/vercel` 12, sitemap, Keystatic 0.6.10 / 6.0.0, GSAP 3.15.1, three.js 0.187, IBM Plex (self-hosted via Fontsource). `astro check`: 0 errors. Palette tokens in `src/styles/global.css` |
| ① `[lang]` routing | ✅ `/id/` and `/en/` prerendered; `/` → `/id/` (301 on Vercel); canonical + hreflang (`id`, `en`, `x-default`) in the layout; sitemap with alternates; language switch keeps the page |
| ② `t()` through zod | ✅ Bilingual fields in Keystatic (`t()`), read through content collections; a blank EN field fails `astro sync`/build with `InvalidContentEntryDataError`. The process flow must have exactly 5 steps (CMS + zod) |
| ③ Keystatic Cloud → Vercel rebuild | ⏳ Admin works in local mode (`/keystatic`, both languages side by side, character limits). Cloud needs BMI's GitHub repo, a keystatic.cloud project and the Vercel project; then set `PUBLIC_KEYSTATIC_CLOUD_PROJECT` |
| ④ H3 scene | ✅ Built (`CoilToDelivery.astro`) with PDF photos. Desktop: pinned 300vh, the track follows the strip's head so the station lighting up is always visible. Phones and short windows (approved 2026-12-11): horizontal too, the heading scrolls past and the track is held for 250vh. The scene is held with CSS `position: sticky` in a tall runway rather than ScrollTrigger's pin (no jump at the start and end of a touch scroll), and every animated part has its own GPU layer (about half the late frames at 4× CPU slowdown). Under 520 px tall: vertical stepper, no pin. Reduced motion: static row on wide screens, static stepper otherwise. No JS: static stepper. Same scroll position gives the same state from above or below. Home JS 45 KB gzip (budget 90). ⏳ Still to do: measure on a real mid-range Android phone |
| ⑤ `.glb` load test | ✅ `t_bracket_05.stp` → `public/models/part.glb` (≈6.8k triangles, 39 KB, 15 KB gzip) via `cascadio` + `gltf-transform` (meshopt). Viewer loads three.js (160 KB gzip) only when the section is about 1 viewport away; renders only on scroll changes, eased frame by frame (scrub), with no renders while idle. On phones the stage is sticky, the pixel ratio is capped at 1.5 and the material is MeshStandard (fixes choppy rotation reported on 2026-12-11). Test page `/spike/part-3d/` (noindex, not in the sitemap; remove in Phase 3) |

Not done in Phase 0: the poster render for the 3D fallback (Phase 2) and the hero as a scroll scene (H1, Phase 3).

**Home build (2026-12-11):** every Home scene is built: H1 `Hero`, H2 `Numbers`, H3 `CoilToDelivery`, H4 `Capabilities`, H5 `Quality`, H6 `Part3D`, H7 `TrustedBy`, H8 `ContactCta` (CTA band + contact details). Their text and photos are in the `homeScenes` singleton (staff-editable, fixed slot counts), with photos from the PDF. Notes:
- **GPU layers:** a scene holds its `will-change` layers only while it is within one screen of the viewport (`liveWhenNear` in `src/lib/motion/gsap.ts`): 63 layers on the page before, 22 after.
- **H6:** the part flips over about its long axis instead of turning about the vertical axis, which showed the bar end-on as a sliver. The poster (`src/assets/images/part/poster.png`) is rendered from the same viewer; the `/spike/part-3d/` test page is removed.
- **H8:** "Request a quotation" opens an email with the subject filled in until the RFQ form exists (Phase 3). "Download PDF" waits for a company-profile PDF that is fit to publish: the current one names the contact person and shows BKP licences and conveyor work.
- **H4:** the links to the Facilities pages come with those pages.
- **Budgets:** Home JS 49 KB gzip (budget 90). Home is about 16.5 screens long on a 1440×900 desktop and 17 on a phone, over the 13-screen target: trim after the device test if it feels long.
- **Measured** at 4× CPU slowdown on a phone profile: a few frames in 100 run late in most scenes. H3 runs somewhat more late frames than before the other scenes were added (a longer page costs about 1 ms more per frame at that slowdown); the real-phone test decides.

## 18. Acceptance Criteria
- [ ] From the homepage alone (ID or EN), a buyer understands BMI's products, process, capacity and quality and can reach the RFQ.
- [ ] Every 🎬 scene scrubs **forward and backward exactly with scroll position**; nothing inside scenes autoplays.
- [ ] Reduced motion shows complete static layouts; JS-off shows all content.
- [ ] Core Web Vitals and Lighthouse targets are met on Home *with* scenes; no long tasks over 50 ms while scrolling on the test Android phone.
- [ ] The `.glb` scene shows the poster first, lazy-loads 3D, and falls back cleanly without WebGL.
- [ ] Every page exists in ID and EN; the build fails on missing translations; the switcher keeps the equivalent page; hreflang validates.
- [ ] Every published fact traces to §5 with C1–C11 resolved. No conveyor or pipe-racking content. No software licenses shown as BMI certifications. Customers appear as text only.
- [ ] A staff member (no GitHub account) edits a part in Keystatic Cloud and sees it live after the rebuild, and cannot break a scene's layout through the CMS.
- [ ] All old WordPress URLs return 301 to the right new page.
- [ ] RFQ works in both languages, including the attachment limit, auto-reply and spam protection.

## 19. Decisions Log

| # | Decision | Answer |
|---|---|---|
| 1 | Fact conflicts (§5.3) | ✅ All resolved |
| 2 | Default language | ✅ Indonesian |
| 3 | Number of CMS editors | ✅ 1–2 (Keystatic Cloud free tier) |
| 4 | Photos | ✅ Launch with existing photos; shoot after launch |
| 5 | Backup RFQ recipient | ✅ None; one inbox only |
| 6 | Business process map (PDF p39) | ✅ Not shown |
| 7 | Analytics | ✅ Vercel Web Analytics + Google Search Console (§16) |
| 8 | Customer names | ✅ Use the PDF list as-is |
| 9 | 3D part | ✅ Received `t_bracket_05.stp` (Creo, 1 solid, 136 faces, 196 KB), moved to `assets-src/3d/`. Converted in Phase 0 to `public/models/part.glb` (39 KB). One solid means rotation only (no separation) |
| 10 | UI palette | ✅ Approved from the colour preview (§11); tokens go into Tailwind in Phase 0 |

## 20. Risks and Mitigations

| Risk | Mitigation |
|---|---|
| Scroll scenes feel heavy or janky on mid-range phones | Phase 0 device test; mobile variants without pinning; transform/opacity only; JS budget |
| Long scenes make users abandon pages | Scroll-length budget; skip anchors; `scene_complete` analytics |
| Staff edits overflow scene layouts | Fixed slots, character limits and required aspect ratios in the CMS |
| Existing photos are low resolution | Design tolerates them (contained sizes, consistent treatment); new shoot after launch (Appendix B); staff swap images in the CMS |
| Fact errors (machine counts, postal code) | §5 fact sheet, C-list sign-off, computed totals |
| Customer IP exposure via photos or 3D | Only BMI-owned designs in 3D; customer parts shown as photos only where approved; no drawings |
| ISO certificate expiry (Jun 2027) | Build warning and a calendar reminder |
| SEO loss on migration | Full 301 map and 404 monitoring |

## 21. AI Agent Execution and Skill Mapping
- **Phase 1:**
  - `content-strategy`, `copywriting`, `ux-copy`: structure and copy.
  - `i18n-localization`, `professional-proofreader`: translation and proofreading.
  - `avoid-ai-writing`, `unslop`: remove generic AI phrasing.
- **Phase 2:**
  - `impeccable` (Claude Code): design direction and **motion/animation** polish.
  - `design-taste-frontend`, `high-end-visual-design`, `tailwind-design-system`, `brand-guidelines`.
- **Phase 3:**
  - `astro`, `tailwind-patterns`, `ui-component`, `ui-page`.
  - `zod-validation-expert` and `backend-security-coder` for the RFQ.
  - Use GSAP's and three.js's own docs for the scenes.
- **SEO and performance:** `seo-technical`, `schema-markup`, `web-performance-optimization`, `speed`.
- **Phase 4:**
  - `playwright-skill` (screenshots at scene progress 0/50/100 %, both locales, reduced motion).
  - `fixing-accessibility`, `wcag-audit-patterns`, `code-reviewer`.
  - Claude Code `impeccable-motion-reviewer` for scene timing and reduced-motion behaviour.

---

## Appendix A — Phase 0 setup

Done on 2026-12-10. The project root already held `.claude/` and `.impeccable/`, so the template was generated in a temp folder and copied in:

```bash
npm create astro@5.3.3 <tmp>/astro-scaffold -- --template minimal --no-install --no-git --yes
# copy the template files into the project root, then:
npm install
npx astro add tailwind react vercel sitemap --yes
npm install @keystatic/core @keystatic/astro gsap three @fontsource/ibm-plex-sans @fontsource/ibm-plex-mono
npm install -D @types/three @gltf-transform/cli @astrojs/check typescript
pip install --user cascadio                # STEP → GLB, see README
```

`astro.config.mjs` sets `site: 'https://bintangmatrixindonesia.com'`, i18n (`id` default, prefixed) and the `/` → `/id/` redirect. Keystatic uses Cloud storage when `PUBLIC_KEYSTATIC_CLOUD_PROJECT` is set, local storage otherwise.

## Appendix B — Photo/video shot list (after launch, built around the scenes)

| Scene / page | Shots |
|---|---|
| H1 Hero | Wide press-floor shot (tandem/progressive line), clean and lit, landscape and portrait crops |
| H3 Coil to Delivery | Coil on the uncoiler · feeder + strip entering the progressive die · press mid-stroke · spot/robot welding (sparks) · tapping · QC final check · finished-goods warehouse · truck loading |
| H4 Capabilities | One hero shot per capability: stamping, forming/wire forming, welding robot, tapping, handlebar line, tool room |
| H5 Quality | CMM probing a part · Hexagon arm in use · profile projector · inspection line with operators (PPE visible) |
| F2 Strip to part | Progressive strip on a seamless background, top-down, evenly lit, plus the finished part |
| Products | Parts on a neutral seamless background, consistent angle and scale reference, per category |
| Plant & Support | Exterior of buildings 1–4 (no sensitive areas), forklifts, trucks |

Shoot in RAW, ≥ 4000 px wide, and keep the people and PPE consistent. Get signed consent from employees who appear in photos.
