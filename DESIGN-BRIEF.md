# Design Brief — Student Helpdesk (LPU Student Information Portal)

## 1. Product & Audience
- **Product:** Student Helpdesk — a fast, authoritative academic & campus information portal and rule-based assistant for Lovely Professional University (44+ degree programmes, 2026–27 fees & LPUNEST scholarship calculators, hostel tariffs, curriculum, and admissions desk).
- **Audience:** Prospective undergraduate/postgraduate students and parents evaluating fees, scholarships, eligibility, and campus life on desktop and mobile.
- **Primary Action:** Search/ask a question or jump straight into a fee/eligibility calculator with zero friction.

## 2. Emotion
**Trustworthy, Crisp, Editorial** — authoritative like a flagship university prospectus paired with the speed and clarity of modern SaaS.

## 3. Direction
**Soft Modern (with Editorial Type Precision)** — Benchmark: Stripe Docs / Monzo / Calm.
- Light, airy warm-alabaster canvas (`#FAF9F6`) with crisp `#FFFFFF` elevated surfaces and hairline borders (`#E4E4E7`), paired with deep obsidian slate (`#070B14` / `#0D131F`) in dark mode.
- Uses **one** disciplined institutional accent (Terracotta Vermilion `#C2410C` / `#EA580C`) on ≤10% of surface area, generous whitespace, asymmetric bento/editorial grids, and `tabular-nums` for all fee/stat figures.

## 4. Palette
| Token | Light Mode | Dark Mode | Role |
|---|---|---|---|
| `--bg-canvas` | `#FAF9F6` | `#070B14` | Page background |
| `--bg-surface` | `#FFFFFF` | `#0D131F` | Primary card & panel surface |
| `--bg-subtle` | `#F3F2EE` | `#131B2E` | Secondary/inset surface |
| `--text-primary` | `#111827` | `#F8FAFC` | Headings & primary copy |
| `--text-secondary` | `#4B5563` | `#CBD5E1` | Body & supporting copy |
| `--text-muted` | `#6B7280` | `#94A3B8` | Metadata & captions |
| `--accent` | `#C2410C` | `#FB923C` | Primary CTA & active indicators |
| `--accent-hover` | `#9A3412` | `#F97316` | Primary CTA hover |
| `--border-subtle` | `#E5E7EB` | `#1E293B` | 1px structural hairlines |

*(No default purple-blue `#7C3AED → #3B82F6` gradients anywhere.)*

## 5. Typography
- **Display (`--font-display`):** `Bricolage Grotesque` (weights 600, 700, 800) — distinctive geometric-humanist display voice for `h1`–`h3` and oversized tabular stats.
- **Body (`--font-sans`):** `Plus Jakarta Sans` (weights 400, 500, 600, 700) — clean, high-legibility UI & body font (replaces default Inter body identity).
- **Mono (`--font-mono`):** `JetBrains Mono` (weights 500, 600) — course codes, tabular fee badges, and status pills.

## 6. Effects Budget (Max 3 Signature Effects)
1. **Frosted Pill Navigation:** Subtle `backdrop-blur-xl` reserved exclusively for the floating top navbar.
2. **Architectural Dot-Grid Hero Wash:** A restrained CSS radial dot-grid + warm light wash in the hero header (zero stock blobs).
3. **Spring-Tactile Card Lift & View Transition Theme Reveal:** Compositor-only (`transform` / `opacity`) hover lift + `prefers-reduced-motion: reduce` fallback.
