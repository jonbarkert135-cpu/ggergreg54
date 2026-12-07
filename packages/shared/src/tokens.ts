// Дизайн-токены из docs/06_design.md (P-0003). Единственный источник цветов/шрифтов.
export const tokens = {
  dark: {
    bg: "#0B0B0C",
    bgElevated: "#141416",
    bgHover: "#1C1C1F",
    border: "#26262A",
    text: "#EDEDEF",
    textMuted: "#9A9AA1",
    textFaint: "#6B6B72",
    accent: "#B6F23A",
    accentHover: "#C8F86A",
    accentInk: "#0B0B0C",
    danger: "#F2545B",
    warning: "#F2B33A",
    success: "#B6F23A",
  },
  light: {
    bg: "#FAFAF9",
    bgElevated: "#FFFFFF",
    bgHover: "#F0F0EE",
    border: "#E4E4E1",
    text: "#18181B",
    textMuted: "#71717A",
    textFaint: "#A1A1AA",
    accent: "#4D7C0F",
    accentHover: "#3F660C",
    accentInk: "#FAFAF9",
    danger: "#DC2626",
    warning: "#B45309",
    success: "#4D7C0F",
  },
  font: {
    sans: "Inter, system-ui, -apple-system, sans-serif",
    mono: "'JetBrains Mono', ui-monospace, monospace",
  },
  radius: { sm: "6px", md: "10px", lg: "16px", full: "9999px" },
  motion: { fast: "150ms", normal: "200ms" },
} as const;

export type Tokens = typeof tokens;

/** Те же токены как CSS-переменные: вставить в :root / [data-theme] в apps/web. */
export function cssVariables(theme: "dark" | "light" = "dark"): string {
  const t = tokens[theme];
  return Object.entries(t)
    .map(([k, v]) => `--${k.replace(/[A-Z]/g, (m) => "-" + m.toLowerCase())}: ${v};`)
    .join("\n");
}
