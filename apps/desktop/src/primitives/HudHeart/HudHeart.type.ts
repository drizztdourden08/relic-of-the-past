/* @layer renderer-hud @kind types */
type HeartMode = 'original' | 'smooth';

type HeartLook = 'glossy' | 'flat';

interface HudHeartProps {
  fill: number;
  mode: HeartMode;
  armor?: number;
  armorPercent?: number;
  scale: number;
  look?: HeartLook;
}

interface HeartTint {
  rim: string;
  highlight: string;
  shade: string;
}

interface ArmorOutlineStep {
  from: number;
  color: string;
}

interface HeartLayersProps {
  clipId: string;
  tint: HeartTint;
  outline: string;
}

export type { ArmorOutlineStep, HeartLayersProps, HeartMode, HeartTint, HudHeartProps };
