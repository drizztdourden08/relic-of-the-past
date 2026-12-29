/* @layer shared-together @kind types */
interface PoseEntry {
  dx: number;
  dy: number;
  tile: number;
  attr: number;
  large: boolean;
}

interface Gear {
  sword: number;
  shield: number;
  outfit: number;
  gloves: number;
}

/** One finished drawing of a player and where it stands, as the core packs it (core/game-hooks/other_players.h). */
interface Pose {
  flags: number;
  module: number;
  submodule: number;
  room: number;
  area: number;
  entrance: number;
  palace: number;
  x: number;
  y: number;
  z: number;
  floor: number;
  facing: number;
  gear: Gear;
  tiles: readonly number[];
  entries: readonly PoseEntry[];
}

interface TileRange {
  first: number;
  last: number;
}

export type { Gear, Pose, PoseEntry, TileRange };
