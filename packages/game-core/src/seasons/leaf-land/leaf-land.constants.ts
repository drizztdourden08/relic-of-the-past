/* @layer bridge-wasm @kind constants */
const GROUND = { open: 1, water: 2, face: 3, behind: 4 } as const;
const HIGHEST = 255;
const SLOPE_SCALE = 100;
const FOOT_ABOVE = { crown: 4, shrub: 2 } as const;
const BLOOM_SHARE = { light: 0.3, dark: 0.62 } as const;
const SPOT_PARTS = 4;
const FULL_TURN = Math.PI * 2;
const LEAF_TONES = {
  hues: 4, green: 4, dark: 8, brown: 16, pale: 17, crimson: 18, dry: 19, lightPetals: [6, 7], darkPetals: [13, 14, 15],
} as const;
const HUE_STEPS: readonly number[] = [0.34, 0.66, 0.86];
const DRAWINGS = { views: 4, curled: 4, petal: 2, steps: [0.3, 0.58, 0.82] } as const;
const TURNED_PARTS: readonly number[] = [0, 0, 0, 1, 3];
const ODD_TONES: readonly { until: number; tone: number }[] = [{ until: 0.1, tone: 16 }, { until: 0.15, tone: 17 }, { until: 0.19, tone: 18 }, { until: 0.24, tone: 19 }];
const RING = { crown: { many: 430, from: 9, wide: 66 }, shrub: { many: 34, from: 5, wide: 24 }, crowded: 0.45, near: 70, slant: 0.72, up: 3 } as const;
const HEAP = { many: 230, from: 18, wide: 34, crowded: 0.5, slant: 0.55, up: 5, hiddenPx: 14, hiddenShare: 0.7 } as const;
const PETAL_RING = { many: 130, from: 16, wide: 46, slant: 0.66, up: 4 } as const;
const WET_SHARE = 0.18;
const DRIFT = { rows: [{ away: -1, share: 0.16 }, { away: -2, share: 0.11 }, { away: -4, share: 0.04 }, { away: 2, share: 0.06 }], cellX: 4, cellY: 5, turn: 91, gain: 1.7, less: 0.35, reach: 260 } as const;
const STRAY = { perPx: 1 / 90, shares: [0.05, 0.34, 0.6] } as const;
const BESIDE: readonly (readonly [across: number, down: number])[] = [[4, 0], [-4, 0], [0, -4], [7, 0], [0, -7], [0, 5]];
const MOST_LEAVES = 14000;
const BORDER_PX = 2;

export {
  BESIDE, BLOOM_SHARE, BORDER_PX, DRAWINGS, DRIFT, FOOT_ABOVE, FULL_TURN, GROUND, HEAP, HIGHEST, HUE_STEPS, LEAF_TONES, MOST_LEAVES, ODD_TONES, PETAL_RING, RING, SLOPE_SCALE, SPOT_PARTS,
  STRAY, TURNED_PARTS, WET_SHARE,
};
