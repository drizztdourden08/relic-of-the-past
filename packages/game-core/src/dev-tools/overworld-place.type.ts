/* @layer bridge-wasm @kind types */
import type { DevCore, Facing, OverworldTarget, Point, TeleportReport } from './dev-tools.type';

interface OverworldAim {
  target: OverworldTarget;
  at: Point | null;
  inWorld: boolean;
  facing?: Facing;
  flags: number;
}

interface LoadedAim extends OverworldAim {
  core: DevCore;
  loaded: TeleportReport;
}

export type { LoadedAim, OverworldAim };
