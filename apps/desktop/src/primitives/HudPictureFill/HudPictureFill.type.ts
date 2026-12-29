/* @layer renderer-hud @kind types */
interface HudPictureFillProps {
  full: string;
  empty?: string;
  width: number;
  height: number;
  fraction: number;
  from?: number;
  to?: number;
  moves?: boolean;
}

export type { HudPictureFillProps };
