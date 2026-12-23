export const hotspotAttr = (id: string) => ({ 'data-hotspot': id });

export const hotspotElement = (id: string) =>
  document.querySelector<HTMLElement>(`[data-hotspot="${CSS.escape(id)}"]`);

export const avoid = {
  hard: { 'data-avoid': 'hard' },
  soft: { 'data-avoid': 'soft' },
} as const;

export const avoidElements = (level: keyof typeof avoid) => [
  ...document.querySelectorAll(`[data-avoid="${level}"]`),
];

export const themeAnimates = { 'data-theme-animates': true } as const;
export const THEME_ANIMATES = '[data-theme-animates]';
