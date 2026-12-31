/* @layer bridge-wasm @kind constants */
import type { GroundParts, GrowthInks, SurfaceLook } from './ground-surfaces.type';
import surfaceTiles from '../../../data/surface-tiles.json';

const ROLE = { none: 0, face: 1, joint: 2, slab: 3, plank: 4, gap: 5, sand: 6, small: 7, smallJoint: 8, waterline: 9, floorTile: 10, board: 12, boardLine: 13, rock: 16, rockStill: 17, roundLit: 18, round: 19, cave: 20, caveStill: 21, rung: 22, block: 24 } as const;
const SURFACE = {
  none: 0, villagePale: 1, villageBrown: 2, cobbles: 3, steppingStones: 4, castleSlab: 5, castleBlocks: 6, graveBricks: 7, ruinSlabs: 8, ruinStones: 9,
  outcastPale: 10, outcastGreen: 11, pyramidSlabs: 12, darkTan: 13, darkGreen: 14, pads: 15, planks: 16, forestFloor: 17, thicket: 18, paleThicket: 19, altar: 20, plainSand: 98, sand: 99,
} as const;
const LAID = { face: ROLE.face, joint: ROLE.joint }, SMALL = { face: ROLE.small, joint: ROLE.smallJoint }, WHOLE = { face: ROLE.slab, joint: ROLE.none }, WOOD = { face: ROLE.plank, joint: ROLE.gap };
const SURFACE_LOOKS: ReadonlyMap<number, SurfaceLook> = new Map([
  [SURFACE.villagePale, { faces: [0x5c], joints: [0x5b], roles: LAID }], [SURFACE.villageBrown, { faces: [0x5f], joints: [0x5e], roles: LAID }],
  [SURFACE.cobbles, { faces: [0x5b], joints: [0x5a], roles: SMALL }], [SURFACE.steppingStones, { faces: [0x3b], joints: [0x3a], roles: SMALL }],
  [SURFACE.castleSlab, { faces: [0x3b], joints: [0x3c], roles: WHOLE }], [SURFACE.castleBlocks, { faces: [0x3c], joints: [0x3b, 0x3a], roles: LAID }],
  [SURFACE.graveBricks, { faces: [0x7a, 0x7e], joints: [0x7d], roles: SMALL }], [SURFACE.ruinSlabs, { faces: [0x7c], joints: [0x7b], roles: LAID }],
  [SURFACE.ruinStones, { faces: [0x7c, 0x7d], joints: [0x7b], roles: SMALL }], [SURFACE.outcastPale, { faces: [0x5f], joints: [0x5e], roles: LAID }],
  [SURFACE.outcastGreen, { faces: [0x3b, 0x3c], joints: [0x3e], roles: SMALL }], [SURFACE.pyramidSlabs, { faces: [0x7c, 0x7d], joints: [0x7b, 0x7a], roles: LAID }],
  [SURFACE.darkTan, { faces: [0x7c], joints: [0x7b], roles: LAID }], [SURFACE.darkGreen, { faces: [0x3c], joints: [0x3b], roles: LAID }],
  [SURFACE.pads, { faces: [0x3c], joints: [0x3b, 0x3a], roles: SMALL }], [SURFACE.planks, { faces: [0x2b, 0x2c, 0x2f], joints: [0x2a], roles: WOOD }],
  [SURFACE.altar, { faces: [0x6c], joints: [0x6b], roles: WHOLE }],
]);
const GROWTH_INKS: ReadonlyMap<number, GrowthInks> = new Map([
  [SURFACE.thicket, { ink: 0x4e, dark: 0x4d, color: 0x21e8 }], [SURFACE.paleThicket, { ink: 0x7c, dark: 0x7b, color: 0x3af5 }],
]);
const KNOWN_TILES: ReadonlyMap<string, number> = new Map(Object.entries(surfaceTiles));
const SAND_INK = { flat: 0x6c, crest: 0x6e } as const;
const DRY_INK = { dark: 0x34, edge: 0x35, grass: 0x36, soil: 0x37 } as const;
const LEAST_DRY_TILES = 4;
const WATERLINE_INK = 0x74;
const BANK_INKS = { first: 0x21, last: 0x23 } as const;
const LAND = { green: 0, dry: 1, thicket: 2 } as const;
const SURFACE_BYTES = 4;
const CALM_STONE = 255;
const WHOLE_STONE_PX = 400;
const GRASSY_SURFACES: ReadonlySet<number> = new Set([SURFACE.sand, SURFACE.forestFloor]);
const NUMBERED_STONES: ReadonlySet<number> = new Set([ROLE.face, ROLE.plank, ROLE.small, ROLE.board]);
const FNV = { start: 2166136261, step: 16777619 } as const;
const NO_PARTS: GroundParts = { hasGrass: false, hasStone: false, hasWalls: false, hasSpikes: false, hasBlades: false };
const TILE_TURNS = [[0, 0], [7, 0], [0, 7], [7, 7]] as const;
const UNKNOWN_LAND = 255;
const PIXELS_PER_MARK_STEP = 260000;
const PIXELS_PER_LAND_STEP = 40000;
const PIXELS_PER_STONE_STEP = 90000;
const STONE_PIXEL_WEIGHT = 4;

export {
  BANK_INKS, CALM_STONE, DRY_INK, FNV, GRASSY_SURFACES, GROWTH_INKS, KNOWN_TILES, LAND, LEAST_DRY_TILES, NO_PARTS, NUMBERED_STONES, PIXELS_PER_LAND_STEP, PIXELS_PER_MARK_STEP, PIXELS_PER_STONE_STEP, ROLE,
  SAND_INK, STONE_PIXEL_WEIGHT, SURFACE, SURFACE_BYTES, SURFACE_LOOKS, TILE_TURNS, UNKNOWN_LAND, WATERLINE_INK, WHOLE_STONE_PX,
};
