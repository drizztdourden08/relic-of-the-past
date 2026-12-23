/* @layer renderer-hud @kind types */
type HeartMode = 'original' | 'smooth';

type HeartLook = 'glossy' | 'flat';

interface HeartColors {
  fill: string;
  empty: string;
  rim: string;
}

interface HeartOutline {
  width: number;
  color: string;
  rimWidth: number;
}

interface HudHeartProps {
  fill: number;
  mode: HeartMode;
  armor?: number;
  scale: number;
  look?: HeartLook;
  colors?: HeartColors;
  outline?: HeartOutline;
}

interface HeartTint {
  rim: string;
  highlight: string;
  shade: string;
}

interface HeartLayersProps {
  clipId: string;
  tint: HeartTint;
  colors: HeartColors;
  outline?: HeartOutline;
}

export type { HeartColors, HeartLayersProps, HeartMode, HeartTint, HudHeartProps };
