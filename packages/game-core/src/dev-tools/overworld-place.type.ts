/* @layer bridge-wasm @kind types */
import type { DevCore, Facing, OverworldTarget, Point, TeleportReport } from './dev-tools.type';

interface ScreenAim {
  target: OverworldTarget;
  at: Point | null;
  inWorld: boolean;
}

interface OverworldAim extends ScreenAim {
  facing?: Facing;
  flags: number;
}

interface LoadedAim extends OverworldAim {
  core: DevCore;
  loaded: TeleportReport;
}

export type { LoadedAim, OverworldAim, ScreenAim };
