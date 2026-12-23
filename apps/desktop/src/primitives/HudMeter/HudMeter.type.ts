/* @layer renderer-hud @kind types */
interface HudMeterProps {
  width: number;
  height: number;
  fraction: number;
  frame: number;
  radius: number;
  frameColor: string;
  fillColor: string;
  sheenColor: string;
  sheenOpacity: number;
  bands?: number;
  trackColor?: string;
  scale: number;
}

interface MeterBand {
  y: number;
  h: number;
}

interface MeterSheenProps {
  rows: readonly MeterBand[];
  frame: number;
  innerW: number;
  frameColor: string;
  sheenColor: string;
  sheenOpacity: number;
}

export type { HudMeterProps, MeterBand, MeterSheenProps };
