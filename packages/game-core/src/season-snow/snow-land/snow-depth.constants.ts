/* @layer bridge-wasm @kind constants */
const HILL = { wide: 34, wideTurn: 1, wideShare: 0.6, small: 13, smallTurn: 2, smallShare: 0.4 } as const;
const GROUND = { worked: 4.7, meadow: 4.9, hill: 2.2 } as const;
const ROAD = { far: 42, pebble: 4, pebbleSides: 3, beside: 2, middle: 6, wide: 18, open: 42, edge: 0.42, slope: 4, stretch: 1.5, size: 12, turn: 41, large: 0.7, fine: 4, fineTurn: 42, small: 0.3, most: 0.3 } as const;
const DRIFT = { from: 13, to: 1, least: 1.2, lee: 1.6, wander: 0.5, size: 11, turn: 3 } as const;
const LEE = { steps: 8, high: 3, before: 2, windward: 0.5, full: 4 } as const;
const EAVES = { high: 8, rows: [1, 3], less: 2.2 } as const;
const COVERED = { gap: 3, share: 0.38, wander: 0.25, size: 7, turn: 4 } as const;
const ROOF = { rise: 14, wideTo: 4, looks: 5, none: 9 } as const;
const ROOF_TOP = { full: 5.4, edge: 0.55, wide: 0.45, least: 0.9, hill: 0.2, lip: 5.2, lipWander: 1.8, lipRow: 3, lipSize: 9, lipTurn: 8, corner: 0.5 } as const;
const LOW_TOP = { full: 3.7, edge: 0.7, wide: 0.3, least: 0.86, hill: 0.28, lipRows: 3, size: 5, turn: 8, least1: 0.5, first: 1, second: 2.2 } as const;
const LEAVES = { wide: 16, wideFull: 4.4, smallFull: 3, least: 0.35, wideSize: 7, smallSize: 4, turn: 5, edge: 0.6, inner: 0.4, innerTo: 3, crownFrom: 0.75, crown: 1.6 } as const;
const THING_DEPTH = 2.2;
const LATE = { dice: 0.16, diceTurn: 6, wide: 0.5, wideSize: 7, stretch: 1.3, small: 0.18, smallSize: 3, smallTurn: 8, dark: 0.6, darkShare: 0.5 } as const;
const JOINT = { reach: 3, step: 0.035, full: 255 } as const;
const LOOK_SCALE = { wall: 16, middle: 128, shade: 40, most: 255 } as const;
const SLOPE = { lean: 0.25, aside: 0.3, down: 0.2, step: 6, turn: 0.2 } as const;
const STEADY = { reach: 3 } as const;
const SLOPE_SHADE = { right: 1.75, left: 0.15, front: 1, back: -0.2 } as const;
const RIM_SHADE = { ridge: -1.1, foot: 0.35, left: 0.5, right: 1.7, nearRight: 0.8, border: 2 } as const;
const VEIL_WIDE = { size: 34, turn: 31, stretch: 1.5, share: 0.6, small: 12, smallTurn: 32, smallStretch: 1.4, smallShare: 0.4 } as const;
const VEIL_SWEPT = { across: 0.8, down: 0.4, stretch: 1.6, size: 24, turn: 33, from: 0.3, to: 0.5, least: 0.52, share: 0.48 } as const;
const VEIL_DEPTH = { least: 0.24, wide: 1.2, joint: 0.38, tilted: 0.55, flat: 0.9, inner: 0.1, innerFrom: 6, leaves: 0.55 } as const;
const VEIL_WALL = { from: 8, to: 1, least: 0.45, wander: 0.6, size: 8, turn: 34 } as const;
const VEIL_SORT = 4;

export {
  COVERED, DRIFT, EAVES, GROUND, HILL, JOINT, LATE, LEAVES, LEE, LOOK_SCALE, LOW_TOP, RIM_SHADE, ROAD, ROOF, ROOF_TOP, SLOPE, SLOPE_SHADE, STEADY, THING_DEPTH,
  VEIL_DEPTH, VEIL_SORT, VEIL_SWEPT, VEIL_WALL, VEIL_WIDE,
};
