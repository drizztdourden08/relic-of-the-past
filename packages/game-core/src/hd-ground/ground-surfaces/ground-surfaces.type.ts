/* @layer bridge-wasm @kind types */
interface SurfaceLook {
  faces: readonly number[];
  joints: readonly number[];
  roles: { face: number; joint: number };
}

interface GrowthInks {
  ink: number;
  dark: number;
  color: number;
}

type InkPair = readonly [own: number, other: number];

interface Pairs {
  list: readonly InkPair[];
  numberOf: (own: number, other: number) => number;
}

interface GroundParts {
  hasGrass: boolean;
  hasStone: boolean;
}

interface FloorLand {
  slot: number;
  row: number;
  isSand: boolean;
  base: number;
  inks: readonly number[];
}

interface SurfaceMap {
  bytes: Uint8Array;
  pairs: Pairs;
  parts: GroundParts;
  hasDry: boolean;
  hasSand: boolean;
  growth: GrowthInks | null;
  floors: readonly FloorLand[] | null;
}

interface SurfaceDraft {
  width: number;
  entries: Uint8Array;
  palette: Uint16Array;
  bytes: Uint8Array;
  from: readonly [x: number, y: number];
}

type SurfaceStep = () => boolean;

export type { FloorLand, GrowthInks, GroundParts, InkPair, Pairs, SurfaceDraft, SurfaceLook, SurfaceMap, SurfaceStep };
