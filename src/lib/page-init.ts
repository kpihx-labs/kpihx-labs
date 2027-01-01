// Unified client-side page widget initializers.
// Executed on first load AND automatically after every pi-transition.js SPA swap.

let active3DRaf = 0;

export function initAllPageWidgets() {
  if (active3DRaf) {
    cancelAnimationFrame(active3DRaf);
    active3DRaf = 0;
  }
  initPortalCarousel();
  initKpihxChronology();
  initProjects3D();
  initFluidCircuit();
  initSkillsFilter();
}

function initPortalCarousel() {
  const track = document.getElementById("k-carousel");
  const prev = document.getElementById("k-car-prev");
  const next = document.getElementById("k-car-next");
  if (!track || (track as any)._kInit) return;
  (track as any)._kInit = true;
  const step = () => Math.max(280, (track.clientWidth || 500) * 0.52);
  prev?.addEventListener("click", () => track.scrollBy({ left: -step(), behavior: "smooth" }));
  next?.addEventListener("click", () => track.scrollBy({ left: step(), behavior: "smooth" }));
}

function initKpihxChronology() {
  const gantt = document.getElementById("k-chrono");
  if (!gantt || (gantt as any)._kInit) return;
  (gantt as any)._kInit = true;

  const items = Array.from(gantt.querySelectorAll<HTMLElement>("[data-tl-item]"));
  const trackEl = document.getElementById("k-tl-track");
  const dateEl = document.getElementById("k-tl-date");
  const nameEl = document.getElementById("k-tl-name");
  const roleEl = document.getElementById("k-tl-role");
  const detailEl = document.getElementById("k-tl-detail");

  function selectItem(el: HTMLElement) {
    items.forEach((n) => n.setAttribute("data-active", n === el ? "true" : "false"));
    if (trackEl) trackEl.textContent = el.dataset.track || "";
    if (dateEl) dateEl.textContent = el.dataset.date || "";
    if (nameEl) nameEl.textContent = el.dataset.name || "";
    if (roleEl) roleEl.textContent = el.dataset.role || "";
    if (detailEl) detailEl.textContent = el.dataset.detail || "";
  }

  items.forEach((el) => {
    el.addEventListener("click", () => selectItem(el));
    el.addEventListener("mouseenter", () => selectItem(el));
    el.addEventListener("focus", () => selectItem(el));
  });
}

function initProjects3D() {
  const canvas = document.getElementById("k-constellation") as HTMLCanvasElement | null;
  const dataEl = document.getElementById("k-projects-data");
  if (!canvas || !dataEl || (canvas as any)._kInit) return;
  (canvas as any)._kInit = true;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const data = JSON.parse(dataEl.textContent || "{}");
  const clustersMap = new Map<string, any>(data.clusters.map((c: any) => [c.id, c]));
  const langColors: Record<string, string> = data.langColors || {};

  let viewMode: "3d" | "catalog" = "3d";
  let colorBy: "cluster" | "language" = "cluster";
  let activeLang = "All";
  let activeCluster = "All";
  let activeOrigin = "All";
  let activeReg = "All";
  let searchTerm = "";
  let selectedId: string | null = "fluid";
  let hoverId: string | null = null;

  const graphShell = document.getElementById("k-graph-shell")!;
  const catalogGrid = document.getElementById("k-catalog-grid")!;
  const countEl = document.getElementById("k-match-count")!;
  const inspBody = document.getElementById("k-insp-body")!;

  // Cluster-grouped 3D sphere coordinates (nodes in same cluster sit in the same neighborhood)
  const clusterIds = data.clusters.map((c: any) => c.id);
  const nodes = data.projects.map((p: any) => {
    const ci = clusterIds.indexOf(p.cluster);
    const group = data.projects.filter((x: any) => x.cluster === p.cluster);
    const gi = group.findIndex((x: any) => x.id === p.id);

    // Cluster center on Fibonacci sphere
    const phiC = Math.acos(1 - (2 * (ci + 0.5)) / clusterIds.length);
    const thetaC = Math.PI * (1 + Math.sqrt(5)) * ci;
    const R = 175;
    const spread = 52;
    const a = (gi / Math.max(1, group.length)) * Math.PI * 2;

    return {
      ...p,
      x3: R * Math.sin(phiC) * Math.cos(thetaC) + Math.cos(a) * spread,
      y3: R * Math.cos(phiC) + Math.sin(a) * spread * 0.75,
      z3: R * Math.sin(phiC) * Math.sin(thetaC) + Math.sin(a * 1.3) * spread * 0.65,
      sx: 0,
      sy: 0,
      sr: p.featured ? 10 : 7,
      visible: true,
    };
  });
  const nodeMap = new Map<string, any>(nodes.map((n: any) => [n.id, n]));

  const edges: Array<{ a: any; b: any }> = [];
  const seen = new Set<string>();
  nodes.forEach((n: any) => {
    (n.related || []).forEach((tid: string) => {
      const key = [n.id, tid].sort().join("--");
      if (!seen.has(key) && nodeMap.has(tid)) {
        seen.add(key);
        edges.push({ a: n, b: nodeMap.get(tid) });
      }
    });
  });

  function nodeColor(n: any, isLight: boolean): string {
    if (colorBy === "language") {
      const primary = n.languages?.[0] || "Python";
      return langColors[primary] || (isLight ? "#1d6f96" : "#d4a15e");
    }
    const cl = clustersMap.get(n.cluster);
    return isLight ? cl?.lightColor || "#1d6f96" : cl?.color || "#d4a15e";
  }

  function matches(p: any): boolean {
    if (activeLang !== "All" && !p.languages.includes(activeLang)) return false;
    if (activeCluster !== "All" && p.cluster !== activeCluster) return false;
    if (activeOrigin !== "All" && (p.origin || "KπX-Labs") !== activeOrigin) return false;
    if (activeReg !== "All" && !p.registries.includes(activeReg)) return false;
    if (searchTerm) {
      const hay = `${p.name} ${p.slug} ${p.summary} ${p.languages.join(" ")} ${p.registries.join(" ")} ${p.cluster}`.toLowerCase();
      if (!hay.includes(searchTerm)) return false;
    }
    return true;
  }

  function applyFilters() {
    let shown = 0;
    nodes.forEach((n: any) => {
      n.visible = matches(n);
      if (n.visible) shown++;
    });
    countEl.textContent = `${shown} / ${nodes.length}+ shown`;
    document.querySelectorAll<HTMLElement>(".k-proj-card").forEach((card) => {
      const n = nodeMap.get(card.dataset.id || "");
      card.style.display = n && n.visible ? "" : "none";
    });
  }

  function renderInspector(id: string | null) {
    const n = id ? nodeMap.get(id) : null;
    if (!n) return;
    const cl = clustersMap.get(n.cluster);
    const linksHtml = Object.entries(n.links || {})
      .map(([k, href]) => {
        const ext = String(href).startsWith("http") ? ` target="_blank" rel="noopener noreferrer"` : "";
        return `<a class="k-btn k-btn-sm" href="${href}"${ext}>${k}</a>`;
      })
      .join("");
    const tagsHtml = [...n.languages, ...n.registries]
      .map((t: string) => `<span class="k-mini-tag">${t}</span>`)
      .join("");
    const relHtml = (n.related || [])
      .filter((rid: string) => nodeMap.has(rid))
      .map((rid: string) => `<button type="button" class="k-rel-btn" data-jump="${rid}">${nodeMap.get(rid).name}</button>`)
      .join("");

    inspBody.innerHTML = `
      <div class="k-insp-kicker">${cl?.label || n.cluster}${n.featured ? " · Flagship" : ""}</div>
      <h3>${n.name}</h3>
      <div class="k-insp-slug">${n.slug}</div>
      <p>${n.summary}</p>
      <div class="k-insp-tags">${tagsHtml}</div>
      <div class="k-insp-links">${linksHtml}</div>
      ${relHtml ? `<div class="k-insp-kicker" style="margin-top:16px">Connected Nodes</div><div class="k-insp-rel">${relHtml}</div>` : ""}
    `;
    inspBody.querySelectorAll<HTMLElement>("[data-jump]").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedId = btn.dataset.jump || null;
        renderInspector(selectedId);
      });
    });
  }

  let yaw = 0.45;
  let pitch = 0.24;
  let zoom = 1;
  let dragging = false;
  let lastX = 0;
  let lastY = 0;

  function resize() {
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    canvas.width = Math.max(300, Math.floor(rect.width * dpr));
    canvas.height = Math.max(300, Math.floor(rect.height * dpr));
    ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  window.addEventListener("resize", resize);
  resize();

  function draw() {
    if (!document.body.contains(canvas)) return;
    const w = canvas!.clientWidth;
    const h = canvas!.clientHeight;
    ctx!.clearRect(0, 0, w, h);

    const isLight = document.documentElement.getAttribute("data-theme") === "light";
    const textCol = isLight ? "#050c12" : "#ffffff";
    const mutedCol = isLight ? "rgba(15,38,56,0.22)" : "rgba(255,255,255,0.14)";
    const accentCol = isLight ? "#1d6f96" : "#d4a15e";

    if (!dragging) yaw += 0.0028;

    const cosY = Math.cos(yaw), sinY = Math.sin(yaw);
    const cosP = Math.cos(pitch), sinP = Math.sin(pitch);

    const projected = nodes.map((n: any) => {
      const x1 = n.x3 * cosY - n.z3 * sinY;
      const z1 = n.x3 * sinY + n.z3 * cosY;
      const y2 = n.y3 * cosP - z1 * sinP;
      const z2 = n.y3 * sinP + z1 * cosP;
      const scale = (500 / (500 - z2)) * zoom;
      n.sx = w / 2 + x1 * scale;
      n.sy = h / 2 + y2 * scale;
      n.sr = (n.featured ? 9.5 : 6.8) * Math.max(0.55, scale);
      return { n, depth: z2, alpha: Math.max(0.28, Math.min(1, (z2 + 240) / 420)) };
    });

    edges.forEach(({ a, b }) => {
      if (!a.visible || !b.visible) return;
      const active = a.id === selectedId || b.id === selectedId || a.id === hoverId || b.id === hoverId;
      ctx!.beginPath();
      ctx!.moveTo(a.sx, a.sy);
      ctx!.lineTo(b.sx, b.sy);
      ctx!.strokeStyle = active ? accentCol : mutedCol;
      ctx!.lineWidth = active ? 1.7 : 0.9;
      ctx!.stroke();
    });

    projected.sort((u: any, v: any) => u.depth - v.depth);

    // Draw nodes first (back to front)
    projected.forEach(({ n, alpha }: any) => {
      const col = nodeColor(n, isLight);
      const isSel = n.id === selectedId;
      const isHov = n.id === hoverId;
      ctx!.save();
      ctx!.globalAlpha = n.visible ? alpha : 0.07;
      if (isSel || isHov) {
        ctx!.beginPath();
        ctx!.arc(n.sx, n.sy, n.sr + 5.5, 0, Math.PI * 2);
        ctx!.strokeStyle = col;
        ctx!.lineWidth = 1.8;
        ctx!.stroke();
      }
      ctx!.beginPath();
      ctx!.arc(n.sx, n.sy, n.sr, 0, Math.PI * 2);
      ctx!.fillStyle = col;
      ctx!.fill();
      ctx!.restore();
    });

    // Screen-space collision-free labels (prioritize selected/hovered, then featured, then front-most)
    const labelCandidates = projected
      .filter(({ n }: any) => n.visible)
      .sort((u: any, v: any) => {
        const score = (x: any) =>
          (x.n.id === selectedId || x.n.id === hoverId ? 1000 : 0) +
          (x.n.featured ? 120 : 0) +
          x.depth * 0.3;
        return score(v) - score(u);
      });

    const placedBoxes: Array<{ x1: number; y1: number; x2: number; y2: number }> = [];
    labelCandidates.forEach(({ n, alpha }: any) => {
      const isSel = n.id === selectedId;
      const isHov = n.id === hoverId;
      const lbl = n.name;
      ctx!.font = `${isSel || isHov ? "600 " : "500 "}11.5px "JetBrains Mono", monospace`;
      const tw = ctx!.measureText(lbl).width;
      const bw = tw + 12;
      const bh = 18;
      const lx = Math.max(bw / 2 + 8, Math.min(w - bw / 2 - 8, n.sx));
      const ly = Math.max(54, Math.min(h - 28, n.sy - n.sr - 8));
      const box = { x1: lx - bw / 2, y1: ly - 13, x2: lx + bw / 2, y2: ly - 13 + bh };

      const collides =
        !isSel &&
        !isHov &&
        placedBoxes.some((b) => !(box.x2 + 4 < b.x1 || box.x1 - 4 > b.x2 || box.y2 + 3 < b.y1 || box.y1 - 3 > b.y2));
      if (collides) return;
      placedBoxes.push(box);

      ctx!.save();
      ctx!.globalAlpha = isSel || isHov ? 1 : Math.max(0.68, alpha);
      ctx!.fillStyle = isLight ? "rgba(248,252,255,0.9)" : "rgba(10,10,12,0.86)";
      ctx!.fillRect(box.x1, box.y1, bw, bh);
      ctx!.fillStyle = isSel || isHov ? accentCol : textCol;
      ctx!.textAlign = "center";
      ctx!.fillText(lbl, lx, ly);
      ctx!.restore();
    });

    active3DRaf = requestAnimationFrame(draw);
  }

  function pickNode(mx: number, my: number): any | null {
    let best: any = null;
    let bestD = 24;
    nodes.forEach((n: any) => {
      if (!n.visible) return;
      const d = Math.hypot(n.sx - mx, n.sy - my);
      if (d < bestD) { bestD = d; best = n; }
    });
    return best;
  }

  canvas.addEventListener("pointerdown", (e) => { dragging = true; lastX = e.clientX; lastY = e.clientY; });
  window.addEventListener("pointerup", () => { dragging = false; });
  canvas.addEventListener("pointermove", (e) => {
    const rect = canvas.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;
    if (dragging) {
      yaw += (e.clientX - lastX) * 0.008;
      pitch = Math.max(-1.25, Math.min(1.25, pitch + (e.clientY - lastY) * 0.008));
      lastX = e.clientX;
      lastY = e.clientY;
    }
    const hit = pickNode(mx, my);
    hoverId = hit ? hit.id : null;
    canvas.style.cursor = hit ? "pointer" : dragging ? "grabbing" : "grab";
  });
  canvas.addEventListener("click", (e) => {
    const rect = canvas.getBoundingClientRect();
    const hit = pickNode(e.clientX - rect.left, e.clientY - rect.top);
    if (hit) { selectedId = hit.id; renderInspector(selectedId); }
  });
  canvas.addEventListener("wheel", (e) => {
    e.preventDefault();
    zoom = Math.max(0.65, Math.min(1.9, zoom - e.deltaY * 0.0008));
  }, { passive: false });

  document.querySelectorAll<HTMLElement>("[data-view]").forEach((btn) => {
    btn.addEventListener("click", () => {
      viewMode = btn.dataset.view as any;
      document.querySelectorAll<HTMLElement>("[data-view]").forEach((b) => b.setAttribute("data-active", String(b === btn)));
      const isCat = viewMode === "catalog";
      graphShell.style.display = isCat ? "none" : "grid";
      catalogGrid.hidden = !isCat;
      if (!isCat) resize();
    });
  });

  document.querySelectorAll<HTMLElement>("[data-color-by]").forEach((btn) => {
    btn.addEventListener("click", () => {
      colorBy = btn.dataset.colorBy as any;
      document.querySelectorAll<HTMLElement>("[data-color-by]").forEach((b) => b.setAttribute("data-active", String(b === btn)));
    });
  });

  document.querySelectorAll<HTMLElement>("#k-lang-pills [data-lang]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeLang = btn.dataset.lang || "All";
      document.querySelectorAll<HTMLElement>("#k-lang-pills [data-lang]").forEach((b) => b.setAttribute("data-active", String(b === btn)));
      applyFilters();
    });
  });

  document.querySelectorAll<HTMLElement>("#k-origin-pills [data-origin]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeOrigin = btn.dataset.origin || "All";
      document.querySelectorAll<HTMLElement>("#k-origin-pills [data-origin]").forEach((b) => b.setAttribute("data-active", String(b === btn)));
      applyFilters();
    });
  });

  document.querySelectorAll<HTMLElement>("#k-cluster-pills [data-cluster]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeCluster = btn.dataset.cluster || "All";
      document.querySelectorAll<HTMLElement>("#k-cluster-pills [data-cluster]").forEach((b) => b.setAttribute("data-active", String(b === btn)));
      applyFilters();
    });
  });

  document.getElementById("k-reg-filter")?.addEventListener("change", (e) => {
    activeReg = (e.target as HTMLSelectElement).value;
    applyFilters();
  });

  document.getElementById("k-proj-search")?.addEventListener("input", (e) => {
    searchTerm = (e.target as HTMLInputElement).value.trim().toLowerCase();
    applyFilters();
  });

  renderInspector(selectedId);
  applyFilters();
  draw();
}

function initFluidCircuit() {
  const board = document.getElementById("k-circuit-board");
  const dataEl = document.getElementById("k-fluid-data");
  if (!board || !dataEl || (board as any)._kInit) return;
  (board as any)._kInit = true;

  const fluidData = JSON.parse(dataEl.textContent || "{}");
  const statusEl = document.getElementById("k-circuit-status");
  const failBtn = document.getElementById("k-sim-failover")!;
  const nodeBtns = Array.from(document.querySelectorAll<HTMLElement>("[data-node-id]"));
  const titleEl = document.getElementById("k-node-title")!;
  const descEl = document.getElementById("k-node-desc")!;
  const servicesEl = document.getElementById("k-node-services")!;

  function renderNode(id: string) {
    const node = fluidData.nodes.find((n: any) => n.id === id);
    if (!node) return;
    nodeBtns.forEach((b) => b.setAttribute("data-active", String(b.dataset.nodeId === id)));
    titleEl.textContent = node.title;
    descEl.textContent = node.description;
    servicesEl.innerHTML = node.services
      .map((svc: any) => {
        const btns: string[] = [];
        if (svc.url) {
          const ext = svc.url.startsWith("http") ? ' target="_blank" rel="noopener noreferrer"' : "";
          btns.push(`<a class="k-btn k-btn-sm" href="${svc.url}"${ext}>Open Live ↗</a>`);
        }
        if (svc.repo) {
          btns.push(`<a class="k-btn k-btn-sm" href="${svc.repo}" target="_blank" rel="noopener noreferrer">Repo</a>`);
        }
        if (Array.isArray(svc.repos)) {
          svc.repos.forEach((r: any) => {
            btns.push(`<a class="k-btn k-btn-sm" href="${r.href}" target="_blank" rel="noopener noreferrer">${r.label}</a>`);
          });
        }
        return `
        <div class="k-card k-svc-card">
          <div class="k-card-top">
            <h3>${svc.name}</h3>
            <span class="k-mini-tag">${svc.type}</span>
          </div>
          <p>${svc.role}</p>
          ${btns.length ? `<div class="k-svc-links">${btns.join("")}</div>` : ""}
        </div>
      `;
      })
      .join("");
  }

  nodeBtns.forEach((b) => b.addEventListener("click", () => renderNode(b.dataset.nodeId || "")));

  let scale = 1;
  function setScale(s: number) {
    scale = Math.max(0.65, Math.min(1.4, s));
    board!.style.transform = `scale(${scale})`;
    const btn = document.getElementById("k-zoom-reset");
    if (btn) btn.textContent = `${Math.round(scale * 100)}%`;
  }
  document.getElementById("k-zoom-in")?.addEventListener("click", () => setScale(scale + 0.15));
  document.getElementById("k-zoom-out")?.addEventListener("click", () => setScale(scale - 0.15));
  document.getElementById("k-zoom-reset")?.addEventListener("click", () => setScale(1));

  failBtn.addEventListener("click", () => {
    const next = failBtn.getAttribute("data-failover") !== "true";
    failBtn.setAttribute("data-failover", String(next));
    board!.setAttribute("data-failover", String(next));
    if (statusEl) {
      statusEl.textContent = next
        ? "FAILOVER ACTIVE · kpihx-pve-debian offline -> Traefik mesh-fallback rerouting via kpihx-ubuntu"
        : "";
    }
    if (next) renderNode("ubuntu-ws");
  });
}

function initSkillsFilter() {
  const secPub = document.getElementById("k-sec-public");
  const secPriv = document.getElementById("k-sec-private");
  if (!secPub || !secPriv || (secPub as any)._kInit) return;
  (secPub as any)._kInit = true;

  let tab = "all";
  let q = "";
  function filterSkills() {
    secPub!.style.display = tab === "private" ? "none" : "";
    secPriv!.style.display = tab === "public" ? "none" : "";
    document.querySelectorAll<HTMLElement>(".k-skill-item").forEach((el) => {
      const hit = !q || (el.dataset.search || "").includes(q);
      el.style.display = hit ? "" : "none";
    });
  }

  document.querySelectorAll<HTMLElement>("[data-skill-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      tab = btn.dataset.skillTab || "all";
      document.querySelectorAll<HTMLElement>("[data-skill-tab]").forEach((b) => b.setAttribute("data-active", String(b === btn)));
      filterSkills();
    });
  });

  document.getElementById("k-skill-search")?.addEventListener("input", (e) => {
    q = (e.target as HTMLInputElement).value.trim().toLowerCase();
    filterSkills();
  });
}
