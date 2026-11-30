export const THEME_COLOR = {
  chartGrid: "var(--theme-chart-grid)",
  chartAxis: "var(--theme-chart-axis)",
  chartSurface: "var(--theme-chart-surface)",
  chartText: "var(--theme-chart-text)",
  chartPrimary: "var(--theme-chart-primary)",
  chartAccent: "var(--theme-chart-accent)",
} as const;

export type ThemeColor = (typeof THEME_COLOR)[keyof typeof THEME_COLOR];
