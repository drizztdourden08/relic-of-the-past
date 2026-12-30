/* @layer bridge-wasm @kind types */
interface WaterParts {
  open: boolean;
  falls: boolean;
  pools: boolean;
  wake: boolean;
  splashes: boolean;
}

interface ShownWater {
  hasStill: boolean;
  hasFalls: boolean;
  hasWake: boolean;
  hasSplashes: boolean;
}

export type { ShownWater, WaterParts };
