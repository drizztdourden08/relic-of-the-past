/* @layer renderer-hud @kind types */
interface HudLiveCanvasProps {
  width: number;
  height: number;
  still?: boolean;
  paint: (ctx: CanvasRenderingContext2D, now: number) => void;
}

export type { HudLiveCanvasProps };
