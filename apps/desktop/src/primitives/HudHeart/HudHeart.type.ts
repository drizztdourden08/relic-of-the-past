/* @layer renderer-hud @kind types */
type HeartMode = 'original' | 'smooth';

type HeartLook = 'glossy' | 'flat';

interface HudHeartProps {
  fill: number;
  mode: HeartMode;
  armor?: number;
  scale: number;
  look?: HeartLook;
}

interface HeartTint {
  rim: string;
  highlight: string;
  shade: string;
}

interface HeartLayersProps {
  clipId: string;
  tint: HeartTint;
}

export type { HeartLayersProps, HeartMode, HeartTint, HudHeartProps };
