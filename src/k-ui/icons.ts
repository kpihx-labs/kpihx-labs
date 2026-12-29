import iconData from "./icons.json";

export type IconName = keyof typeof iconData.icons;

export function renderIcon(name: IconName, size = 16, className = ""): string {
  const inner = iconData.icons[name];
  if (!inner) return "";
  const cls = className ? ` class="${className}"` : "";
  return `<svg${cls} width="${size}" height="${size}" viewBox="${iconData.viewBox}" fill="none" stroke="currentColor" stroke-width="${iconData.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;
}
