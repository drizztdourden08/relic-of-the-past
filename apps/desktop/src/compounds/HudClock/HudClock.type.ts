/* @layer renderer-hud @kind types */
import type { HudClockLook } from '@rotp/hud';

interface ClockPaints { day: string; dusk: string; haze: string; night: string; sun: string; moon: string; line: string }

interface HudClockProps {
  look: HudClockLook;
  paints: ClockPaints;
  hourNow: () => number | null;
  width: number;
  height: number;
  cell: number;
}

interface ClockMoment { night: number; dusk: number; turn: number }

interface ClockDrawing {
  ctx: CanvasRenderingContext2D;
  paints: ClockPaints;
  moment: ClockMoment;
  size: { w: number; h: number };
}

type DrawClock = (drawing: ClockDrawing, cell: number) => void;

interface ClockBody { x: number; y: number; r: number; paint: string }

export type { ClockBody, ClockDrawing, ClockMoment, ClockPaints, DrawClock, HudClockProps };
