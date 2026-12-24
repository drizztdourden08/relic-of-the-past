/* @layer shared-storage @kind types */
type LayerReport = {
  unchanged: number;
  fits: number;
  rewrapped: number;
  fallback: number;
  lines: number[];
  fallbackNames: string[];
};

type PackCoverage = { language: string | null; count: number; found: number };

export type { LayerReport, PackCoverage };
