---
name: kpihx-labs
description: >
  KπX kernel top reference — the central entry point for understanding the
  KπX sovereign kernel ecosystem. References k-context (HOT context),
  k-infras (central infrastructure map → per-infra skills), k-clis (CLI
  registry), k-ai (AI hub + agent runtime registry), k-opencode (OpenCode-exclusive
  hook architecture), and all top skills. Also documents the cross-infra project directory
  ($HOME/Work/KpihX-Labs/Homelab/) and the presentation knowledge base.
  Load for kernel orientation, architecture overview, or project registry.
  NOT for generic project init (→ k-project). NOT for infra-specific tasks
  (→ k-infras → appropriate k-* infra skill).
license: private
metadata:
  author: KpihX
  version: "2.14.1"
  scope: kernel
allowed-tools: Bash(*), "*"
---

# KpihX-Labs — Kernel Top Reference

**⚠️ WHEN EDITING THIS FILE, YOU MUST ALSO UPDATE THE HEADER (VERSION, ETC.) AND THE FOOTER (CHANGELOG).**

> **This skill is the kernel-level entry point.** It does not contain infra-specific details — those live in their dedicated skills (see structure below).

---

## KπX Kernel Structure

```
kpihx-labs (this skill — kernel top reference)
│
├── k-context    (HOT context — session log, active projects, current intent)
├── k-infras     (central infrastructure map)
│   ├── k-ubuntu          (Ubuntu workstation — this machine)
│   ├── k-openvino         (OpenVINO local LLM serving — Intel Arc iGPU)
│   ├── k-pve             (Proxmox VE hypervisor)
│   │   ├── k-pve-debian     (Debian VM)
│   │   └── k-pve-dockerhost (Docker host VM)
│   └── k-phones      (Android phones)
│
├── k-ai         (AI hub + agent runtime registry — Colab, Explore, runtime configs)
├── k-opencode   (OpenCode-exclusive hook architecture — scripts/plugins/opencode-hooks/, hooks-standard.md)
├── k-clis       (CLI registry — routes to all k-* CLI skills)
├── k-final      (post-work closure checklist)
├── k-project    (project init templates)
├── k-skill-creator (skill creation & governance)
│
├── [top skills with OS-specific refs]
│   ├── k-tmux / k-optim / k-browser / k-code
│   ├── k-hermes / k-nvim / k-docker
│   ├── k-windows (Windows/WSL/MSYS2 platform hub)
│   └── … (see references/ for full list)
│
├── [generic top skills]
│   ├── k-ai / k-classification / k-cloudflare / k-clis
│   ├── k-drive / k-git / k-git-pages / k-google / k-tex / k-link
│   ├── k-mail / k-media / k-meta / k-microsoft / k-napkin / k-openvino
│   ├── k-opencode / k-openvino / k-pptx / k-qmd / k-rclone / k-tailscale
│   ├── k-tg / k-tick / k-whats / k-desk / k-x
│   └── kpihx (identity hub)
│
└── k-context/references/refactor.md (skills refactoring plan)
```

Implicit hierarchy: documented in `k-infras`. Not reflected in filesystem — skills are flat under `skills/`.

---

## OS-Specific References Governance

Skills that have platform-specific behaviors use `refs/<os>.md` files to document them. This is the **single source of truth** for OS-specific variations.

### File naming convention

| File | OS | Scope |
|------|----|-------|
| `refs/ubuntu.md` | Ubuntu (native) | Local workstation paths, apt, systemd, GNOME, Intel Arc GPU |
| `refs/windows.md` | Windows | Native Windows paths + **WSL subsection** (WSL aliases, WSL-specific configs, winget install for editors/CLIs) |
| `refs/debian.md` | Debian Linux | Server-specific paths, apt, systemd differences from Ubuntu |
| `refs/pve.md` | Proxmox VE | PVE-specific CLI tools, storage, networking |

### Rules

1. **`refs/` files are always OS/Platform-oriented.** Never machine-oriented (use infra skills for that). A `refs/windows.md` documents Windows-specific editor paths or WSL tmux aliases — not that a given Windows host has a specific Chrome profile.
2. **The main `SKILL.md` stays generic.** It should work on any supported OS without modification. OS-specific details live exclusively in `refs/`.
3. **Infra-specific vs OS-specific**: If a detail changes between machines running the same OS (e.g., different Chrome profiles on two Windows machines), it belongs in the **infra skill** of that machine, not in `refs/windows.md`.
4. **Each `refs/` file is self-contained** — readable on its own without cross-referencing the main skill.
5. **WSL is documented under `refs/windows.md`** with a clear `### WSL` subsection, not in a separate file. WSL is Windows subsystem — one file per OS.

---

## Infrastructure Directory Standard

Every KpihX infrastructure machine MUST have the following directory layout:

| Path | Purpose | Source |
|------|---------|--------|
| `~/.agents/` | KpihX kernel — symlink to `~/Labs/KpihX-Labs/.agents`, clone of the private `git@github.com:kpihx-labs/agents.git` repo | Git clone (private) |
| `~/Labs/KpihX-Labs/` | Work directory — all projects, code, experiments live here | Created on each machine |
| `~/Labs/KpihX-Labs/.agents/` | Symlink → `~/.agents/` | `ln -sf ~/.agents ~/Labs/KpihX-Labs/.agents` |
| `~/Labs/KpihX-Labs/AGENTS.md` | Per-infra AGENTS.md — empty by default, can contain infra-specific agent instructions | Created empty if absent |

### Rationale

- `~/.agents/` is the **canonical kernel location** — the git repo root. Everything (skills, rules, hooks, agents, assets) lives here.
- `~/Labs/KpihX-Labs/` is the **work directory** — not a git repo itself, but contains all projects as subdirectories or repos.
- `~/Labs/KpihX-Labs/.agents/` is a **symlink** so that paths like `~/Labs/KpihX-Labs/.agents/skills/...` work consistently across all machines, even when code references the kernel from within the workspace.
- `~/Labs/KpihX-Labs/AGENTS.md` exists per-infra so that machine-specific agent instructions can be added without modifying the shared kernel.

### Workspace Shortcuts (GRAVÉ)

`~k` (+ `$KLABS`/`$KHOME`) → `~/Labs/KpihX-Labs/` · `~l` (+ `$LABS`) → `~/Labs/` · `~e`/`$EXPLORE` → `~/Labs/Explore/` · `~a`/`$AGENTS` → kernel · `~r`/`$RAW` → `~/RAW/` (default scratch/draft workspace) · `~d` → `~/Downloads` · `~g` → `~/Gdrive` · `~gx` → `~/Gdrive_X`. Shell shortcuts defined in every `.kshrc` (Section 1 exports + Section 2 `hash -d`). Agents are always launched from there — **default reflex:** when KπX references a file/project without a path, search `~k` first (`ls ~k`, `plocate`, `rg`).

### Setup on a new machine

```bash
# 1. Clone the kernel (private repo — SSH key required)
#    Canonical path is ~/Labs/KpihX-Labs/.agents — never ~/.agents alone
mkdir -p ~/Labs/KpihX-Labs
git clone git@github.com:kpihx-labs/agents.git ~/Labs/KpihX-Labs/.agents   # real repo
ln -sfn ~/Labs/KpihX-Labs/.agents ~/.agents                            # symlink

# 2. Stay on main — the default for every infra (never create a new branch)
#    Only the two pre-existing per-infra branches are legitimate (rules/git-branch-per-infra.md)
cd ~/Labs/KpihX-Labs/.agents
INFRA=$(hostname | tr '[:upper:]' '[:lower:]')   # or: source libs/jsonc/jsonc_lib.sh && INFRA=$(current_infra)
if git show-ref --verify --quiet "refs/heads/$INFRA"; then git switch "$INFRA"
else git switch main
fi

# 3. Create an (empty) per-infra AGENTS.md if needed
touch ~/Labs/KpihX-Labs/AGENTS.md
```

> **Branch policy (GRAVÉ):** `main` is the default and integration branch for every infra. Only the two pre-existing per-infra branches (`blglaptop139-wsl`, `deep-pc6`) are legitimate; never create a new one. After clone, stay on `main` unless your infra already owns one of those branches. Before every `commit`/`push`, `git fetch github` + `git rebase github/main` if `main` moved. Push only your branch (`make push` → `github`+`gitlab`, NEVER `origin`), then PR to `main`. See `rules/git-branch-per-infra.md` + `k-infras` → Branch Policy.

### Current machines

| Machine | Has `~/.agents/`? | Has `~/Labs/KpihX-Labs/`? | Symlink? | AGENTS.md? |
|---------|-------------------|---------------------|----------|------------|
| **kpihx-ubuntu** | ✅ | ✅ | ✅ | ✅ (compact synthesis) |
| **kpihx-pve** | ✅ | ✅ | ❌ | ❌ |
| **kpihx-pve-debian** | ✅ | ✅ | ❌ | ❌ |
| **kpihx-s25** | ❌ (Termux) | ❌ | ❌ | ❌ |

---

## Workspace Conventions

### Non-code file routing

For content that is not code or infrastructure, use the standard XDG directories under `$HOME`:

| Directory | Purpose |
|-----------|---------|
| `$HOME/Pictures/` | Generated visuals (Napkin, Excalidraw exports), screenshots |
| `$HOME/Documents/` | Docs, PDFs, notes, text exports |
| `$HOME/Downloads/` | Temporary downloaded files |
| `$HOME/Videos/` | Recordings, screencasts |

> Code and infra → `$HOME/Work/` only. Non-code files never live in `$HOME/Work/`.

### Storage philosophy (physical layout)

| Root | Nature | Location |
|------|--------|----------|
| `~/Labs/` | Projects in general (code, git, LaTeX, builds). | Always local (physical disk). |
| `~/Docs/` | Document nature files (real docs, images, even videos when they are documents). | Usually another partition, external disk, or mount. Created as needed. |
| `~/Gallery/` | Diverse media (cold memory: photos, keepsakes, raw captures). | Usually another partition, external disk, or mount. Created as needed. |
| `~/Archives/` | Archived material (frozen, superseded, kept for record). | Usually another partition, external disk, or mount. Created as needed. |

`Labs` is always local. `Docs`, `Gallery`, `Archives` live on bulk storage and are
mounted when needed. Some are created only when the need appears.
Full rule: `~/Labs/AGENTS.md` → Storage philosophy.

### Engineering Standards

| Standard | Rule |
|----------|------|
| Build backend | `uv_build` for Python · Bun for JS/TS |
| Architecture | Independent packages in `src/<pkg>/` — no monoliths |
| Pattern | Directive-Sequential (Executor logic ↔ Orchestrator lifecycle) |
| Python naming | `snake_case` for local/import · dashes for PyPI/CLI/repo name |
| Makefile | Every project — `make push` pushes to ALL remotes simultaneously |
| Docker base | Python → `python:3.12-slim` · JS/TS → `oven/bun:1-slim` |
| GitLab MCPs | All MCPs in `kpihx-labs` GitLab group namespace |
| PyPI name ≠ module | Use `[tool.uv.build-backend] module-name = "<import_name>"` to decouple |
| **Config standard (JSONC)** | KπX config files are **JSONC** (JSON + `//` comments) for `.agents/` assets and non-code config (self-documenting, single source of truth). **Code projects** prefer plain `config.py`/`config.ts` (no import needed). **Secrets** always in `.env` (never committed). See `k-project` → Config Standard. Kernel assets: `assets/infras_skills.jsonc`, `assets/services.jsonc`, `assets/links.jsonc`. |

---

## Config & Assets (JSONC)

All kernel-level config and registries live as **JSONC** under `~/.agents/assets/` (comments allowed — self-documenting, single source of truth). The current infra is resolved from tailscale via `infras_skills.jsonc`.

| Asset | Purpose | Consumed by |
|-------|---------|-------------|
| `assets/infras_skills.jsonc` | flat infra → k-* skill map | `startup-context.js` hook, `libs/jsonc/jsonc_lib.sh` `current_infra` |
| `assets/services.jsonc` | `.agents`-owned systemd services (direct list, `infras:[...]` or `*`) | `scripts/services/check-services.sh`, `reload-services.sh` |
| `assets/links.jsonc` | `.agents`-owned symlinks (direct list, `infras:[...]` or `*`) | `scripts/links/set-links.sh`, `check-links.sh` |

Shared libs (single source of truth, each has sh/py/js twins — see `libs/AGENTS.md`):
- JSONC helpers: `~/.agents/libs/jsonc/jsonc_lib.sh` (strip_jsonc / jsonc_valid / load_jsonc / current_infra / infra_matches) with Python (`jsonc_lib.py` — strip_jsonc / load_jsonc / load_jsonc_obj) and JS (`jsonc_lib.js` — stripJsonc / loadJsonc / loadJsoncObj). Python/JS callers import from `libs/jsonc/` instead of re-implementing comment-stripping (single source of truth; added 2026-08-15).
- Env helpers: `~/.agents/libs/env/env_lib.sh` (env_keys / env_has_value / env_validate_format / env_keys_not_in_example / env_load) with Python (`env_lib.py`) and JS (`env_lib.js`) twins. `.env` handling is centralized here — never re-implement `set -a; source` inline in a script. Secrets zero-touch: these helpers only expose key NAMES and present/empty status, never VALUES.

> **Libs-first reflex (MANDATORY):** before creating any helper/parser/loader inside `.agents`, **check `libs/` first** (especially `libs/jsonc/` and `libs/env/` for infra-skill scripts). If a fitting library exists, USE it; if not, add a new twin set there and expose it via a check in `scripts/`. Never duplicate logic inline.

> **Lint/type config single source of truth (2026-08-15):** `ruff.toml` centralizes rule ignores + `[lint.per-file-ignores]` (e.g. `E402` for scripts that `sys.path.insert` before importing local libs — no scattered `# noqa: E402` inline); `pyrightconfig.json` declares `extraPaths = ["libs", "scripts/check_skills"]` so pyright resolves shared sibling imports (no `reportMissingImports`). Both live at `.agents/` root — update there, never inline.

> **Update mandate (MANDATORY):** whenever you create or change a `.agents` service, symlink, or outside-`$HOME` config copy, **update the corresponding JSONC asset** (`services.jsonc` / `links.jsonc`) so `make check-services` / `make check-links` stay accurate. The `.agents/` asset is the source of truth; local paths inside `$HOME` are symlinks back to it, and files outside `$HOME` (`/etc/...`) are deployed as verified copies (`"deployment": "copy"`, never symlinks).
>
> **External repo references convention (2026-08-15):** references to `.agents` files **from external repos** (techskills, 𝛱/TechSkills, Homelab, presentation, tutorials) use the **gitlab URL** of the real `.agents` file (`https://gitlab.com/kpihx/agents/-/blob/main/<path>`), **not a local template symlink**. `.agents` stays the single source of truth; no duplicate local symlinks into `.agents` from external repos.

---

## SSH & Tailscale — Quick Reference

Detailed maps live in:
- **Full infrastructure SSH map:** `k-infras` (central map with all aliases, routes, targets)
- **Per-infra SSH details:** each infra skill documents its own SSH specifics
- **Tailscale config:** `k-tailscale` (installation, serve, funnel, DERP)
- **SSH config source of truth:** `$HOME/.ssh/config` (aliases, jump hosts, port forwards)

> **Authentication Guard:** SSH keys are managed by the Bitwarden Desktop App (not `Vaultwarden`). When connecting, the Bitwarden Desktop App will spawn an **explicit authorization popup** that MUST be manually approved for `ssh` to succeed (otherwise it fails instantly with `Permission denied (publickey)`).

---

## Projects (`$HOME/Work/KpihX-Labs/Homelab/`)

Source code for all KpihX-Labs projects lives here. When a KπX project is mentioned, check this directory first.

| Project | Purpose | Deployed on |
|---------|---------|-------------|
| `kpihx_labs/` | Main infra stack (Docker Compose) | `k-pve-debian` (Debian VM) |
| `imhotep/` | — | — |
| `polytask/` | — | — |
| `sentinel/` | — | — |
| `wa-bot/` | WhatsApp bot | — |
| `sh/` | Homelab shell scripts (backup, boot notify, etc.) | — |
| `presentation/` | Knowledge / docs project (see below) | GitHub Pages |

> Personal flagship outside Homelab: **`cv`** (live LaTeX CV, CI/CD reference)
> → local `$HOME/Labs/KpihX-Labs/cv` · github `KpihX/cv` · gitlab `kpihx/cv`
> (full doc → `k-tex`, identity entry → `kpihx`).

---

## Knowledge Base — `$HOME/Work/KpihX-Labs/Homelab/presentation/`

Living knowledge/research project. Key `.md` at root: `README`, `VISION`, `IDEAS`, `STATE_OF_THE_ART`, `EVOLUTION`, `PORTABILITY`. Docsify site published at `kpihx-labs.github.io/presentation/` (`_sidebar.md`, `index.html`). Sub-structure:

- **`techskills/`** — (moved out) Step-by-step guides now live in Explore (see `## Explore` below), not here.
- **`scripts/`** — utility scripts: `check_links.sh`, `check_templates.sh`, `check_tutos.sh`

---

## Explore — Sharing & Exploration HQ (`~/Labs/Explore/`, `~e`/`$EXPLORE`)

Explore is where everything KπX builds gets **diffused**: tech side on TechSkills, science side on ScienCurious — both public Docsify sites, both mirrored on GitHub + GitLab. A `lab/` corner holds quick experiments with ML libs preinstalled (numpy, matplotlib, scipy — `uv run` from `lab/scripts/`).

| Project | Role | Local path | GitHub | GitLab |
|---------|------|-----------|--------|--------|
| **TechSkills** | Tech diffusion — Ubuntu field notes, 40+ tutorials (system/dev/net/apps/ai/proxies…) | `~/Labs/Explore/techskills/` | `KpihX/techskills` (+ Pages site) | `kpihx/techskills` |
| **ScienCurious** | Science diffusion — visual maths/physics articles (Manim, culling, integration…) | `~/Labs/Explore/sciencurious/` | `KpihX/sciencurious` | `kpihx/sciencurious` |
| **lab** | Rapid prototyping — throwaway scripts, preinstalled ML stack | `~/Labs/Explore/lab/` | — (local only) | — (local only) |

---

## Maintenance Reflex

- For homelab optimization posture, weekly maintenance state, backup rotation, and cross-cutting cleanup guidance, load `k-optim`
- For agent kernel governance, load `k-ai` (AI hub + runtime registry) + `k-opencode` (hook architecture)
- For infrastructure-specific maintenance, load the relevant infra skill from `k-infras`

---

## Insights Discipline (mandatory)

- Read `$HOME/.agents/skills/kpihx-labs/references/insights.md` before non-trivial work in this skill domain.
- Update `$HOME/.agents/skills/kpihx-labs/references/insights.md` at the end of the task with durable lessons (mistakes to avoid, validated fixes, and anti-repeat guidance).
- Keep insights autonomous and evolutionary: add/refine/restructure entries proactively to prevent repeated errors.

## Visual Assets

| File | Description |
|------|-------------|
| `kpihx-labs.jpg` | KπX-Labs — photorealistic lightbulb with neural network (original) |
| `kpihx-labs_logo.png` | KπX-Labs — illustrated line-art logo with "KπX-Labs" text (Gemini-generated) |
| `kpihx-labs_banner.png` | KπX-Labs banner |
| `kpihx-labs_logo-bgone.png` | KπX-Labs illustrated logo — bgone background removed |
| `kpihx-labs_logo-nobg.png` | KπX-Labs illustrated logo — nobg (FeyNobg) background removed |

## Changelog

| Date | Agent | Action |
|------|-------|--------|
| 2026-09-19 | [LIVE] | v2.14.1 : Explore paths fixed to `~/Labs/Explore/` (techskills, sciencurious, lab no longer under `KpihX-Labs/`); shortcut line completed with `~l`, `~g`, `~gx`. |
| 2026-09-18 | [COLAB] | v2.14.0 : filesystem reorg GROUPE B, all workspace paths migrated to the `~/Labs/KpihX-Labs` prefix (`~e` to `~/Labs/Explore/`), cv pointer updated, storage philosophy section added (Labs local, Docs/Gallery/Archives on bulk storage, created as needed). |
| 2026-09-10 | [LIVE] | v2.13.1 — `k-desk` added to generic top skills list (desk-proxy desktop automation). |
| 2026-09-05 | [LIVE] | v2.13.0 — **Explore HQ documented**: new `## Explore` section (TechSkills = tech diffusion, ScienCurious = science diffusion — local paths + github/gitlab remotes + `lab/` ML playground); stale `presentation/techskills/` block replaced with pointer. |
| [SUMMARY] | — | v2.12.1 cv pointer + k-tex · v2.12.0 workspace shortcuts · v2.11.0 k-openvino · v2.10.0 k-windows · v2.9.1/v2.9.0 branch-per-infra · older → prior SUMMARY |
