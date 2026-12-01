# Design Elevate Report — Student Helpdesk

## 1. Design Brief Summary
- **Direction:** Soft Modern + Institutional Editorial Precision (Stripe Docs / Monzo benchmark)
- **Palette:** Warm Alabaster `#FAF9F6` canvas / `#FFFFFF` elevated surface (Dark: `#070B14` / `#0D131F`) + Terracotta Vermilion `#C2410C` accent (`≤ 10%` surface area).
- **Typography:** `Bricolage Grotesque` (600/700/800) display + `Plus Jakarta Sans` (400/500/600/700) body + `JetBrains Mono` (500/600) tabular/code accents.
- **Effects Budget (3 max):**
  1. Frosted glass pill navigation (`Navbar.jsx`)
  2. Restrained architectural dot-grid hero texture (`.bg-dot-grid` in `src/index.css` & `Home.jsx`)
  3. Compositor-only (`transform` / `opacity`) card lift & View Transitions theme reveal (`prefers-reduced-motion` guarded)

## 2. Before vs. After Audit
- **Before (`ui-audit-before.json`):** `Home.jsx` used uniform 4-column (`grid-cols-4`) and 3-column (`grid-cols-3`) card rows, Inter as body identity, no `:root` CSS custom-property token layer, and emoji icons (`👋`, `📊`, `💡`) in `FloatingAiAssistant.jsx` & `chatbotApi.js`.
- **After (`ui-audit-after.json`):**
  - `Home.jsx` has **0 high-severity** and **0 identical-card-grid** findings (`ui_audit.py` global score remains inflated by third-party `.claude/plugins/` files and `design-elevate-review.html` example snippets in the repo root, plus Tailwind `slate-*` class names).
  - `FloatingAiAssistant.jsx` and `chatbotApi.js` emoji-as-UI-icon tells removed.
  - Added `:root` & `.dark` design tokens (`--bg-canvas`, `--bg-surface`, `--bg-subtle`, `--text-primary`, `--text-secondary`, `--text-muted`, `--accent`, `--accent-hover`, `--border-subtle`, `--shadow-card`, `--ease-out`).

## 3. Elevations Shipped
- **Typography & Tokens (`index.html`, `tailwind.config.js`, `src/index.css`):** Switched from Inter-default body to `Bricolage Grotesque` + `Plus Jakarta Sans` + `JetBrains Mono` with CSS custom properties.
- **Hero & Tabular Stats (`Home.jsx`):** Replaced hero background photo clutter with `.bg-dot-grid` architectural texture and converted the 4-box stat grid into an oversized `tabular-nums` hairline-divided editorial stat strip.
- **Asymmetric Bento & Editorial Grids (`Home.jsx`):**
  - **Core Tools:** Asymmetric bento (`Fees & Scholarships` `2×2` featured card with live CSE base & LPUNEST summary + `Eligibility Checker` `2×1` + `Hostel & Living Tariffs` & `Checklists & Deadlines`).
  - **Key Landmark Hubs:** Asymmetric `12-col` editorial split (`7-col` featured **Academic Block & Chancellery** + `5-col` stacked **Central Library** & **Uni-Mall**).

## 4. Verification
- **Frontend Production Build (`npm run build`):** Passed in 3.59s.
- **Accessibility & Motion:** `prefers-reduced-motion: reduce` disables/simplifies animations in `src/index.css:214`; all `Home.jsx` Core Tools cards are semantic `<button>` elements with `focus-visible:ring-2`.

## 5. Recommended Assets to Commission Next
1. **Custom Isometric / Architectural Line Illustrations** for the 4 Core Tools (Tuition, Eligibility, Hostels, Admissions) to replace generic icon squircles.
2. **High-Resolution Daylight Campus Photography** (16:9 WebP, 1600px wide) for Block 30, Shanti Devi Mittal Library, and Uni-Mall.
3. **Custom SVG University Crest / Wordmark Lockup** for light and dark surfaces.
