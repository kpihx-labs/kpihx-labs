import aiLogo from "../k-ui/logos/ai.svg?raw";
import cloudLogo from "../k-ui/logos/cloud.svg?raw";
import findLogo from "../k-ui/logos/find.svg?raw";
import fluidLogo from "../k-ui/logos/fluid.svg?raw";
import homelabLogo from "../k-ui/logos/homelab.svg?raw";
import hypehorizonLogo from "../k-ui/logos/hypehorizon.svg?raw";
import kpihxLogo from "../k-ui/logos/kpihx.svg?raw";
import labsLogo from "../k-ui/logos/labs.svg?raw";
import sciencuriousLogo from "../k-ui/logos/sciencurious.svg?raw";
import techskillsLogo from "../k-ui/logos/techskills.svg?raw";
import { renderIcon } from "../k-ui/icons";

export const logoMap: Record<string, string> = {
  "ai.svg": aiLogo,
  "cloud.svg": cloudLogo,
  "find.svg": findLogo,
  "fluid.svg": fluidLogo,
  "homelab.svg": homelabLogo,
  "hypehorizon.svg": hypehorizonLogo,
  "kpihx.svg": kpihxLogo,
  "labs.svg": labsLogo,
  "sciencurious.svg": sciencuriousLogo,
  "techskills.svg": techskillsLogo,
  ai: aiLogo,
  cloud: cloudLogo,
  find: findLogo,
  fluid: fluidLogo,
  homelab: homelabLogo,
  hypehorizon: hypehorizonLogo,
  kpihx: kpihxLogo,
  labs: labsLogo,
  sciencurious: sciencuriousLogo,
  techskills: techskillsLogo,
};

// Authentic colored tech & concept SVG marks harmonized for dark & light themes
const techSvgs: Record<string, string> = {
  python: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M11.9 2C7.8 2 8.1 3.8 8.1 3.8v2h4v.7H6.5S3 6.1 3 10.6s3 4.3 3 4.3h1.8v-2.1s-.1-3 2.9-3h4.9s2.8.1 2.8-2.7V4.6S18.8 2 11.9 2zm-1.6 1.6a.9.9 0 1 1 0 1.8.9.9 0 0 1 0-1.8z" fill="#3776AB"/><path d="M12.1 22c4.1 0 3.8-1.8 3.8-1.8v-2h-4v-.7h5.6s3.5.4 3.5-4.1-3-4.3-3-4.3h-1.8v2.1s.1 3-2.9 3H8.4s-2.8-.1-2.8 2.7v2.5S5.2 22 12.1 22zm1.6-1.6a.9.9 0 1 1 0-1.8.9.9 0 0 1 0 1.8z" fill="#FFD43B"/></svg>`,
  typescript: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="2.5" y="2.5" width="19" height="19" rx="3" fill="#3178C6"/><path d="M7 11.5h5m-2.5 0V18m4.5-1.2c.6.7 1.4 1.1 2.4 1.1 1.3 0 2.1-.7 2.1-1.6 0-1-.7-1.4-2-1.8l-.8-.3c-1-.3-1.5-.8-1.5-1.5 0-.9.8-1.5 1.9-1.5.9 0 1.6.3 2.1.8" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/></svg>`,
  rust: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="8.5" stroke="#E07A5F" stroke-width="1.8" stroke-dasharray="2.5 1.5"/><path d="M8.5 15.5V8.8h4.2a2.1 2.1 0 0 1 0 4.2H8.5m3.7 0 2.8 2.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  c: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><polygon points="12,2.5 20.5,7.3 20.5,16.7 12,21.5 3.5,16.7 3.5,7.3" fill="#5C8DBC" opacity="0.22" stroke="#659AD2" stroke-width="1.7"/><path d="M15.2 9.4a4.2 4.2 0 1 0 0 5.2" stroke="#659AD2" stroke-width="2.1" stroke-linecap="round"/></svg>`,
  java: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M8 14h8v2a4 4 0 0 1-8 0v-2zm8 0h1.5a1.5 1.5 0 0 1 0 3H16" stroke="#ED8B00" stroke-width="1.8" stroke-linecap="round"/><path d="M10.5 11c-.8-1.2.8-2.2 0-3.5M13.8 11c-.8-1.2.8-2.2 0-3.5" stroke="#5382A1" stroke-width="1.6" stroke-linecap="round"/><path d="M6.5 20h11" stroke="#ED8B00" stroke-width="1.7" stroke-linecap="round"/></svg>`,
  bash: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="2.5" y="4" width="19" height="16" rx="2.5" stroke="#4EAA25" stroke-width="1.7"/><path d="M7 9.5 10 12l-3 2.5M12 15h5" stroke="#4EAA25" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  sql: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><ellipse cx="12" cy="6.5" rx="7.5" ry="3" stroke="#4169E1" stroke-width="1.8"/><path d="M4.5 6.5v11c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-11M4.5 12c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3" stroke="#4169E1" stroke-width="1.8"/></svg>`,
  latex: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 17V7h2v8h4.5v2H5zm7.5 0 3.2-5-3-5h2.2l2 3.4L19 7h2.1l-3 5 3.2 5H19l-2.2-3.7L14.7 17h-2.2z" fill="#00A3A3"/></svg>`,
  pytorch: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3.5a8.5 8.5 0 1 0 6.2 2.7" stroke="#EE4C2C" stroke-width="2" stroke-linecap="round"/><circle cx="15.8" cy="6.2" r="1.7" fill="#EE4C2C"/></svg>`,
  jax: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 15.5 9.5 7l4.5 8.5L18.5 7" stroke="#9C27B0" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="9.5" cy="7" r="1.6" fill="#26A69A"/><circle cx="14" cy="15.5" r="1.6" fill="#42A5F5"/></svg>`,
  openvino: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="3" stroke="#0071C5" stroke-width="1.8"/><rect x="8.5" y="8.5" width="7" height="7" rx="1" fill="#0071C5"/><path d="M9 2v2m6-2v2M9 20v2m6-2v2M2 9h2m-2 6h2m16-6h2m-2 6h2" stroke="#0071C5" stroke-width="1.6" stroke-linecap="round"/></svg>`,
  huggingface: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="#FFD21E" opacity="0.2" stroke="#FFD21E" stroke-width="1.8"/><circle cx="9" cy="10.2" r="1.1" fill="#FFD21E"/><circle cx="15" cy="10.2" r="1.1" fill="#FFD21E"/><path d="M8.5 14.2c1 1.4 2.2 2 3.5 2s2.5-.6 3.5-2" stroke="#FFD21E" stroke-width="1.8" stroke-linecap="round"/></svg>`,
  numpy: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3 20 7.5v9L12 21l-8-4.5v-9L12 3z" stroke="#4DABCF" stroke-width="1.8"/><path d="M12 12v9m0-9 8-4.5M12 12 4 7.5" stroke="#4DABCF" stroke-width="1.6"/></svg>`,
  scipy: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="8.5" stroke="#8CAAE6" stroke-width="1.7"/><path d="M7.5 15c1.5-4.5 7.5-1.5 9-6" stroke="#8CAAE6" stroke-width="2" stroke-linecap="round"/></svg>`,
  linux: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3c2.8 0 4.5 2.4 4.5 6.2 0 2.5 1.5 4.2 1.5 6.3 0 2.3-2.5 4-6 4s-6-1.7-6-4c0-2.1 1.5-3.8 1.5-6.3C7.5 5.4 9.2 3 12 3z" stroke="#FCC624" stroke-width="1.7"/><circle cx="10.2" cy="8.5" r="0.9" fill="#FCC624"/><circle cx="13.8" cy="8.5" r="0.9" fill="#FCC624"/><path d="M10.5 11.2h3" stroke="#FCC624" stroke-width="1.6" stroke-linecap="round"/></svg>`,
  docker: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 13h16c-.4 3.6-2.9 6-7.6 6C7.6 19 4.5 16.7 4 13z" stroke="#2496ED" stroke-width="1.7" fill="#2496ED" fill-opacity="0.18"/><rect x="6.5" y="9" width="2.8" height="2.6" fill="#2496ED"/><rect x="10.3" y="9" width="2.8" height="2.6" fill="#2496ED"/><rect x="14.1" y="9" width="2.8" height="2.6" fill="#2496ED"/><rect x="10.3" y="5.5" width="2.8" height="2.6" fill="#2496ED"/></svg>`,
  traefik: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="6" cy="12" r="2.2" stroke="#24A1C1" stroke-width="1.8"/><circle cx="18" cy="6.5" r="2.2" stroke="#24A1C1" stroke-width="1.8"/><circle cx="18" cy="17.5" r="2.2" stroke="#24A1C1" stroke-width="1.8"/><path d="M8.2 11.2 15.8 7.3M8.2 12.8l7.6 3.9" stroke="#24A1C1" stroke-width="1.7"/></svg>`,
  tailscale: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="6" cy="6" r="1.7" fill="currentColor" opacity="0.4"/><circle cx="12" cy="6" r="1.7" fill="currentColor" opacity="0.4"/><circle cx="18" cy="6" r="1.7" fill="currentColor" opacity="0.4"/><circle cx="6" cy="12" r="1.8" fill="currentColor"/><circle cx="12" cy="12" r="1.8" fill="currentColor"/><circle cx="18" cy="12" r="1.8" fill="currentColor"/><circle cx="6" cy="18" r="1.7" fill="currentColor" opacity="0.4"/><circle cx="12" cy="18" r="1.8" fill="currentColor"/><circle cx="18" cy="18" r="1.7" fill="currentColor" opacity="0.4"/></svg>`,
  cloudflare: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6.5 17.5h11a3.5 3.5 0 0 0 .6-6.9A5.2 5.2 0 0 0 8 8.8a4 4 0 0 0-1.5 8.7z" stroke="#F38020" stroke-width="1.8" fill="#F38020" fill-opacity="0.16"/></svg>`,
  "gitlab ci": `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 20 3.5 13.5 6 5l2.8 6h6.4L18 5l2.5 8.5L12 20z" stroke="#FC6D26" stroke-width="1.7" fill="#FC6D26" fill-opacity="0.2" stroke-linejoin="round"/></svg>`,
  neovim: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 19V5l4 3.5V19H5zm10-14 4 3.5V19h-4V5z" fill="#57A143" fill-opacity="0.35" stroke="#57A143" stroke-width="1.5"/><path d="M5 5l14 14" stroke="#46A6E6" stroke-width="2" stroke-linecap="round"/></svg>`,
  pypi: `<svg viewBox="0 0 24 24" fill="none" stroke="#E0A050" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2 3 7l9 5 9-5-9-5z"/><path d="M3 12l9 5 9-5"/><path d="M3 17l9 5 9-5"/></svg>`,
  npm: `<svg viewBox="0 0 24 24" fill="none" stroke="#CB3837" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="6" width="18" height="12" rx="1.5"/><path d="M7 10v4m4-4v6m4-6v4m2-4v4"/></svg>`,
  crates: `<svg viewBox="0 0 24 24" fill="none" stroke="#E07A5F" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="M12 22V12m0 0L3.3 7M12 12l8.7-5"/></svg>`,
  kaggle: `<svg viewBox="0 0 24 24" fill="none" stroke="#20BEFF" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6.5 4v16"/><path d="M17.5 4 8.5 12l9 8"/></svg>`,
  grid: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="6" cy="6" r="2.2"/><circle cx="18" cy="7" r="2.2"/><circle cx="12" cy="18" r="2.2"/><path d="M8.2 6.4 15.8 7M7.1 8l3.9 8M16.9 9l-3.9 7"/></svg>`,
  file: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/></svg>`,
  mail: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>`,
  terminal: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 17l6-5-6-5"/><path d="M12 19h8"/></svg>`,
  target: `<svg viewBox="0 0 24 24" fill="none" stroke="var(--k-accent)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill="var(--k-accent)"/></svg>`,
  shield: `<svg viewBox="0 0 24 24" fill="none" stroke="var(--k-accent)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3 4.5 6v6c0 5 3.2 8.2 7.5 9.5 4.3-1.3 7.5-4.5 7.5-9.5V6L12 3z"/><path d="M9.5 12l1.8 1.8 3.5-3.8"/></svg>`,
  sparkles: `<svg viewBox="0 0 24 24" fill="none" stroke="var(--k-accent)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z"/><path d="M18.5 16l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8.8-2.2z"/></svg>`,
};

export function renderBadgeIcon(key: string, size = 15): string {
  const k = (key || "").trim();
  const low = k.toLowerCase();
  const compact = low.replace(/\s+/g, "");
  if (logoMap[k]) {
    return `<span class="k-micro-logo" style="width:${size}px;height:${size}px">${logoMap[k]}</span>`;
  }
  if (techSvgs[low] || techSvgs[compact]) {
    return `<span class="k-micro-logo" style="width:${size}px;height:${size}px">${techSvgs[low] || techSvgs[compact]}</span>`;
  }
  const core = renderIcon(low as any, size);
  return core ? `<span class="k-micro-logo" style="width:${size}px;height:${size}px">${core}</span>` : "";
}
