# DESIGN_BRIEF — Sovereign Portal & Unified Design System (`kpihx-labs`)

> Living design & architecture brief capturing the investigation, aesthetic DNA, validated decisions, and target primitives for the `kpihx-labs` portal, personal portfolio, and reusable `k-ui` design system.
> **Rule:** Code, templates, and tokens remain **100% content-agnostic** (all personal/brand copy, links, projects, and timelines live strictly in versioned JSON/Markdown data files).

---

## 1. Validated Architecture Decisions (2026-12-29)

1. **URL & Information Architecture**
   - **`/` (Apex Portal — `kpihx-labs.com`)**: Global hub referencing the ecosystem — open-source tools & registries (PyPI, crates.io, npm, F-Droid), infrastructure (`Fluid`, homelab presentation), research (`Explore/π`), and media channels (`ScienCurious`, `TechSkills`, `HypeHorizon`).
   - **`/kpihx` (Personal Portfolio)**: Dedicated personal showcase — trajectory (ENSPY 2021–2024 → École Polytechnique X24 2024–2028 → Apprentis d'Auteuil 2024 → Lokad 2025 → DxO 2026), philosophy ("Problem First → Why before How → Visualization"), flagship works, and contact.
2. **Technical Stack & HITL-Controlled Dynamism**
   - **Retire the legacy Django shell** (`apps/`, `templates/core/home.html` with generic `indigo-500` Tailwind).
   - **Modern static / SSG frontend** (Astro or Vite + TypeScript), **100% data-driven** from versioned JSON/Markdown manifests (`data/projects.json`, `data/timeline.json`, `data/media.json`, `data/services.json`, `data/site.json`).
   - **HITL-controlled dynamism**: Scheduled OpenCode automations query live sources (GitHub/GitLab releases, PyPI/crates.io/npm versions, YouTube/TikTok media feeds, service health) and open a **reviewable Pull Request / Merge Request** (or diff approval) updating `data/*.json`. Merging triggers automatic build & deploy — zero unreviewed live mutations, zero runtime database bloat.
3. **Unified Design System (`k-ui`)**
   - Extract strict CSS design tokens + locked UI primitives so **every** sibling site (`ai.kpihx-labs.com`, `fluid`, `k-homelab-presentation`, `ScienCurious`, `TechSkills`, `HypeHorizon`) inherits one coherent visual grammar without ever drifting into arbitrary colors, mismatched border radii, or "AI purple" clichés.

---

## 2. Visual & Aesthetic DNA (Anchors)

### Anchor Sources Inspected
- **LinkedIn Banner (`Banniere_Pro.png`)**: `~/Gdrive_X/Medias/KpihX/Covers/Banniere_Pro.png` — Light, airy slate-gray palette; Africa→Europe map drawn entirely out of subtle `π` characters; fine trajectory curve; node graph of `π` on the left; discrete `KπX-Labs` mark.
- **Unicode / `π` Typographic Generator**: `~/Labs/Explore/lab/src/lab/logo.py` — 4 families (`KπX_BOLD`, `KπX_COMPACT`, `KπX_π_BOLD`, `KπX_π_COMPACT`) × 5 heights (`S6`–`S16`) + `_LABS` variants.
- **Brand Marks**:
  - Personal mark (`~/.agents/skills/kpihx/assets/kpihx_logo.png`): minimalist fine-line dark slate hooded silhouette behind a `KπX` laptop.
  - Lab mark (`~/Gdrive_X/Medias/KpihX/Logo_Kpihx_Labs.png`): fine-line neural-graph lightbulb + `KπX-Labs` (keep subtle/integrated, never overpowering).
- **Claude Design Thread**: `https://claude.ai/chat/e3fe03e8-08bf-3a21-ad9b-0a30144aa073` (origin of `Banniere_Pro.png` refinements).

### Aesthetic Principles (Refined — Iteration 2, 2026-12-29)
- **Direction Locked: Variant A (`Terminal Editorial`)**, explored across **3 refined monochrome tonalities**:
  - **A1 — Deep Carbon** (`#0a0a0b` → `#111113` → `#17171a`) — crisp OpenCode/terminal dark.
  - **A2 — Elevated Anthracite** (`#19191b` → `#212124` → `#29292d`) — velvety raised gray inspired by Claude Dark.
  - **A3 — Atmospheric Mist (Light)** (inspired by `Banniere_Pro.png` — **NEVER flat `#ffffff`**): luminous porcelain-mist left (`#f3f6f8`) fading into cool pale glacier-slate (`#e4ecf1` → `#d3e0e8` → `#c6d7e2`) with subtle sunlit warm dust and crisp translucent hairline surfaces (`rgba(250,252,254,0.56)`), deep slate ink `#142029`, glacier-teal accent `#1f647a`, and **soft light glacier-blue `π` puzzle glyphs (`rgb(74, 136, 164)`)** directly echoing the `π` map on `Banniere_Pro.png`.
  - **Subtle tonal depth in all 3 modes**: `A1` and `A2` also use a restrained atmospheric radial/linear field (no dead flat planes).
- **Golden Rule of Content — Litote (Say little to mean much)**:
  - **Ruthless minimalism**: maximum **1 heading + 1 short line** per block/card. No category eyebrow stacks (`// Infrastructure`), no redundant tag clouds, no AI filler prose.
  - **Timeline rule (`/kpihx`)**: **dates strictly ABOVE the axis**, **milestone name strictly BELOW** (full institution/role revealed subtly on hover/focus — never 3 stacked text lines).
- **Signature Visual — Orthogonal `π` Puzzle Morphing (NOT a full-screen carpet, NOT cursor-following)**:
  - Negative space stays **calm and empty (~85% clear)** — never flood the whole viewport with `π` characters.
  - Crisp, upright, mathematically aligned `π` glyphs on an **orthogonal pixel-character grid** assemble and disassemble cleanly like a minimalist geometric puzzle (no wavy distortion, no cursor-chasing).
  - **Contextual morphing**: idle cycle morphs cleanly between `KπX` and `π`; hovering or focusing a card/item triggers the puzzle to reassemble into that item's silhouette/word (`FLUID`, `CLI`, `π`, `MEDIA`, `X24`, `DxO`…).
- **Restrained Accent**: At most **one** surgical accent token (e.g., muted amber status dot), never rainbow badges or indigo/purple gradients.
- **Typography & Geometry**:
  - Clean neo-grotesque sans (`Geist` / `Inter`) + precision monospace (`Geist Mono` / `JetBrains Mono`), self-hosted for sovereignty.
  - Strict, consistent micro-radius scale (`4px` / `8px` max).

### Hard Guardrails (Anti-Patterns for All Future Agents)
- ❌ No "AI purple" (`indigo-500`, violet gradients, glowing neon borders).
- ❌ No heavy blurred drop shadows or gaudy glassmorphism.
- ❌ No mixed color palettes across cards or random border radii.
- ❌ No hardcoded personal strings in component code (data-driven JSON/MD only).

---

## 3. Iteration Archive & Decision Log (Append-Only)

| Version | File / Source | Date | KπX Feedback & Key Takeaways |
|---|---|---|---|
| **Claude V1** | Claude thread `e3fe03e8…` | 2026-12-29 | Variant A (`Terminal Editorial`) chosen over B & C. Too much text/eyebrows; timeline stacked 3 lines; Light mode was flat white ("éclaté totalement plat"); cursor-chasing `π` wave rejected. |
| **AGY V1** | [`mockups/agy-kui-v1.html`](mockups/agy-kui-v1.html) (preserved untouched) | 2026-12-29 | **Light mode `A3` ("Brume bleutée" + `π` bleu clair) validated as "époustouflant"** — benchmark reference! Dark mode gradient liked, needs darker tonal variants (Claude's `#000` is too black, V1 A1 slightly too light). `π` puzzle was stuck too high in top-right; needs to be centered, denser yet porous, and automatic. |
| **Claude V2** | Claude thread `e3fe03e8…` (`KπX-Labs · Design system v2`) | 2026-12-29 | Great litote timeline (`dates` above, `name` below) and **better centered, thicker `π` puzzle**. Dark background too pure black; generated before the bluish-light-mode feedback. |
| **AGY V2** | [`mockups/agy-kui-v2.html`](mockups/agy-kui-v2.html) | 2026-12-29 | Preserves `L1 Brume bleutée` identically (**100% LOCKED as Light mode!**); `π Dense` preferred. **Correction on Dark modes**: KπX wants **ZERO blue in Dark mode** — pure neutral black/graphite/gray monochrome gradients bridging Claude's `#000` and AGY V1. |
| **AGY V3** | [`mockups/agy-kui-v3.html`](mockups/agy-kui-v3.html) | 2026-12-29 | **Zero-blue pure monochrome dark gradients** (`D1 Obsidienne`, `D2 Carbone`, `D3 Graphite`) + `L1 Brume` + `π Dense`. **LOCKED**: **`D1 Obsidienne`** (Dark), **`L1 Brume`** (Light), **`π Dense`**. |
| **AGY V4** | [`mockups/agy-kui-v4.html`](mockups/agy-kui-v4.html) | 2026-12-29 | Built strictly on locked `D1 Obsidienne` + `L1 Brume` + `π Dense`. **Selected**: **`M3 85%` coverage** + **`Marée` (Islands & Peninsulas)**; Claude Web dropped (too slow). Feedback: peninsulas extended too far inward, tide clearing needed to be much stronger/cleaner, and dark-mode text felt too grayed-out / lacking affirmation. |
| **AGY V5** | [`mockups/agy-kui-v5.html`](mockups/agy-kui-v5.html) | 2026-12-29 | **Locked `M3 85%` + `Marée`** on `D1 Obsidienne` / `L1 Brume` + `π Dense`. **LOCKED**: **`Côte 7%`** + **`T3 Net`**. |
| **AGY V6** | [`mockups/agy-kui-v6.html`](mockups/agy-kui-v6.html) | 2026-12-29 | Final micro-test on locked stack (`D1 Obsidienne`, `L1 Brume`, `π Dense`, `M3 85%`, `Marée`, `Côte 7%`, `T3 Net`). **Decision**: remove coastal peninsulas altogether (**`Sans rivage`** validated!). |
| **AGY V7** | [`mockups/agy-kui-v7.html`](mockups/agy-kui-v7.html) | 2026-12-29 | **FINAL LOCKED VISUAL REFERENCE**: `D1 Obsidienne` (Dark) + `L1 Brume` (Light) + `π Dense` (fixed `13.5px`, scale-invariant) + `M3 85%` + `T3 Net` + **`Sans rivage`** (default active, with optional 1-click preview of `Rivage Net` / `Rivage Fondu`). |

---

## 4. Iteration Plan

1. **Visual Exploration with Claude Web** (`e3fe03e8-...`): Generate 2–3 interactive HTML/CSS/JS mockup directions (Dark + Light, Portal `/` + Portfolio `/kpihx`, live `π` character field) and iterate with KπX until locked.
2. **Design System Skill (`k-ui`)**: Curate best-in-class minimalist UI skill patterns from GitHub + lock our canonical CSS tokens, typography scale, spacing, radii, and component guardrails into a reusable `k-ui` skill.
3. **Implementation (`kpihx-labs`)**: Replace Django with the SSG app + data schemas + GitHub remote sync (`gitlab` + `github`) + HITL automation workflow + Fluid deployment.
4. **Rollout**: Progressively align sibling `*.kpihx-labs.com` sites onto `k-ui` tokens.
