/* @layer renderer-hud @kind types */
interface HudFlatBarProps {
  width: number;
  height: number;
  fraction: number;
  colors: { fill: string; empty: string; rim: string };
  outline?: { width: number; color: string; rimWidth: number };
  scale: number;
}

export type { HudFlatBarProps };
