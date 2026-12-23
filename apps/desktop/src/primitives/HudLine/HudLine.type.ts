/* @layer renderer-hud @kind types */
interface HudLineProps {
  points: readonly { x: number; y: number }[];
  color: string;
  width: number;
  dot: number;
  scale: number;
}

export type { HudLineProps };
