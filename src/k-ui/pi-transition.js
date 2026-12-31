/* ============================================================================
   pi-ui - Immersive π Morph-Reveal Transition Primitive (opt-in)
   Usage:
     import { initPiTransitions } from "./pi-transition.js";
     initPiTransitions({ setSpec: setPiSpec, durationMs: 680 });
   Markup:
     <a href="/kpihx/" data-pi-transition="logo:kpihx">Open /kpihx</a>
   Rules:
     - Strictly opt-in via [data-pi-transition]
     - Instant bypass on Ctrl/Cmd/Shift/Alt/middle-click or prefers-reduced-motion
     - Calibrated ~680ms total (180ms veil fade -> 380ms π morph hold -> navigate)
   ============================================================================ */

export function initPiTransitions({
  setSpec,
  resumeSpec,
  durationMs = 680,
  fadeTargets = "main, .k-header, .k-footer, .k-shell",
  canvasSelector = ".k-pi-canvas",
} = {}) {
  if (typeof window === "undefined" || typeof document === "undefined") return;

  const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let busy = false;

  // Smooth arrival fade-in when coming from a π transition
  try {
    if (sessionStorage.getItem("pi-transition-active") === "1") {
      sessionStorage.removeItem("pi-transition-active");
      if (!reduced) {
        document.documentElement.classList.add("pi-transition-enter");
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            document.documentElement.classList.remove("pi-transition-enter");
          });
        });
      }
    }
  } catch {}

  // Inject minimal transition styles once (4px/8px safe, zero layout shift)
  if (!document.getElementById("pi-transition-style")) {
    const style = document.createElement("style");
    style.id = "pi-transition-style";
    style.textContent = `
      .pi-transition-leaving ${fadeTargets.split(",").map((s) => s.trim()).join(", .pi-transition-leaving ")} {
        opacity: 0 !important;
        transform: translateY(6px);
        transition: opacity 0.2s cubic-bezier(0.22, 1, 0.36, 1), transform 0.22s cubic-bezier(0.22, 1, 0.36, 1) !important;
        pointer-events: none !important;
      }
      .pi-transition-leaving ${canvasSelector} {
        z-index: 60 !important;
        opacity: 1 !important;
        transition: opacity 0.22s ease !important;
      }
      .pi-transition-enter main,
      .pi-transition-enter .k-shell {
        opacity: 0;
        transform: translateY(4px);
      }
      main, .k-shell {
        transition: opacity 0.22s ease, transform 0.22s ease;
      }
    `;
    document.head.appendChild(style);
  }

  function trigger(spec, onComplete) {
    if (reduced || busy) {
      onComplete?.();
      return;
    }
    busy = true;
    if (spec && typeof setSpec === "function") {
      try { setSpec(spec); } catch {}
    }
    document.documentElement.classList.add("pi-transition-leaving");
    window.setTimeout(() => {
      try { sessionStorage.setItem("pi-transition-active", "1"); } catch {}
      onComplete?.();
      // Safety reset for external tabs / preview demos
      window.setTimeout(() => {
        document.documentElement.classList.remove("pi-transition-leaving");
        if (typeof resumeSpec === "function") {
          try { resumeSpec(); } catch {}
        }
        busy = false;
      }, 260);
    }, Math.max(300, Math.min(900, durationMs)));
  }

  document.addEventListener("click", (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const el = e.target.closest("[data-pi-transition]");
    if (!el) return;
    const href = el.getAttribute("href");
    if (!href || href.startsWith("#")) return;
    const spec = el.getAttribute("data-pi-transition") || el.getAttribute("data-pi-logo") || "";
    const target = el.getAttribute("target");
    e.preventDefault();
    trigger(spec, () => {
      if (target === "_blank") {
        window.open(href, "_blank", "noopener,noreferrer");
      } else {
        window.location.href = href;
      }
    });
  });

  // Restore cleanly on back/forward bfcache navigation
  window.addEventListener("pageshow", () => {
    document.documentElement.classList.remove("pi-transition-leaving");
    busy = false;
  });

  return { trigger };
}
