# Static Portal & Portfolio (Astro 5 + k-ui)

Data-driven static portal and personal portfolio built with Astro 5 and the `k-ui` monochrome atmospheric design system.

## Structure

- `content/`: Versioned JSON manifests driving all visible copy, links, timeline steps, and `π` motifs (`content.example/` provides a generic starting template).
- `src/k-ui/`: Synced `k-ui` tokens, responsive primitives, curated SVG icons, and scale-invariant `π` canvas engine.
- `public/shapes/`: Vector SVG silhouettes rendered on the orthogonal `π` grid.
- `Dockerfile`: Multi-stage build (`bun` -> `nginx:1.27-alpine`).

## Commands

```bash
bun install
bun run dev       # Local preview on http://127.0.0.1:4321
bun run build     # Static production bundle in dist/
```
