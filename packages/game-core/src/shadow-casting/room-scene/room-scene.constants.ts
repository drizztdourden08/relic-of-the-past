/* @layer bridge-wasm @kind constants */
import type { RoomLightKind, RoomLightWay } from '@rotp/game-data';
import { TILE_PX } from '../area-tiles';
import type { PictureKind } from './room-scene.type';

const ROOM_TILES = 64;
const ROOM_CELLS = ROOM_TILES * ROOM_TILES;
const TILE_NUMBER = 0x3ff;
const PALETTE_SHIFT = 10;
const PALETTE_MASK = 7;
const PALETTE_COLORS = 16;
const BLACK_PICTURE = 'black';
const NOTHING: Readonly<Record<PictureKind, number>> = { wall: 0, standing: 0, floor: 0 };

const WALL_NATURES: ReadonlySet<number> = new Set([
  0x01, 0x02, 0x04, 0x10, 0x11, 0x12, 0x13, 0x18, 0x19, 0x1a, 0x1b, 0x28, 0x29, 0x2a, 0x2b, 0x54, 0x6c, 0x6d, 0x6e, 0x6f,
]);
const STANDING_NATURES: ReadonlySet<number> = new Set([0x27, 0x50, 0x51, 0x52, 0x53, 0x55, 0x56, 0x57, 0x63]);

const MARK_FACTOR = 0x01000193;
const FLOOR_NATURES: ReadonlySet<number> = new Set([0x00, 0x09, 0x0d, 0x0e, 0x0f, 0x22]);
const BARE_WALLS: ReadonlySet<number> = new Set([0x01, 0x04, 0x10, 0x11, 0x12, 0x13, 0x18, 0x19, 0x1a, 0x1b]);
const FLOOR_PATTERN = 4;
const FLOOR_REACHES: readonly number[] = [2, 3, 5];
const FLOOR_ROW_REACH = 16;
const FLOOR_VOTES = 5;
const INSIDE_SHARE = 0.25;
const QUARTER_TILES = 32;
const LEFT_PIXEL = 0x80;
const STANDING_HEIGHT = 11;
const BASE_DEPTH = 6;
const BASE_FADE = 3.4;
const BASE_FALL = 1.6;
const BASE_REACH = 4;
const BASE_ROUND = 2.5;
const LEAST_BASE_SHADE = 0.3;
const SIDE_WAY = { across: 0.5, down: 0.866 } as const;
const SIDE_LENGTH = 6;
const SIDE_SOFT_PX = 0.8;
const SIDE_TAPS = [-1, 0, 1] as const;
const SIDE_SHARE = 0.42;
const UNDER_TOP = 0.62;
const OWN_MARK = 128;
const SHADE_MARKS = 127;
const NEAR_CELLS = [0, -1, 1, -ROOM_TILES, ROOM_TILES, -ROOM_TILES - 1, 1 - ROOM_TILES, ROOM_TILES - 1, ROOM_TILES + 1];
const STANDING_SOFT_PX = 1;
const LARGEST_STANDING = 40;
const LOWER_FLOOR = -24;
const DEEPEST_FLOOR = -60;
const FLOOR_LOOK = 6;
const LEDGE_WAYS = [{ across: 0, down: 1, thickest: 9 }, { across: 1, down: 0, thickest: 9 }, { across: 1, down: 1, thickest: 6 }, { across: 1, down: -1, thickest: 6 }] as const;
const LOWEST_LEDGE = 6;
const RAIL_LOOK: readonly number[] = [-1, 1, -2, 2, -ROOM_TILES, ROOM_TILES];
const WALL_FOOT = 2;
const WALL_BLEND = 2;
const HALF_TILE = 32;
const BESIDE: readonly number[] = [1, -1, ROOM_TILES, -ROOM_TILES];
const AROUND: readonly number[] = [...BESIDE, ROOM_TILES + 1, ROOM_TILES - 1, 1 - ROOM_TILES, -1 - ROOM_TILES];
const NO_LOOK = { across: 0, down: 0, away: 0, share: 0 } as const;
const LIFT = { share: 0.4, most: 1.09 } as const;
const LONGEST_GAP = 24;
const SHORT_GAP = 3;
const RUN_OUT_PX = 18;
const CORNER_PX = 30;
const CORNER_NORMAL = 0.97;
const DIAGONAL_STEP = Math.SQRT2;
const FLOOR_REPEATS: readonly number[] = [2, -2, ROOM_TILES * 2, -ROOM_TILES * 2, 4, -4, ROOM_TILES * 4, -ROOM_TILES * 4];
const LIKE_FLOOR = 48;
const OVERHANG = { reach: 6, wider: 0.8, least: 0.34, darker: 0.016, most: 0.85 } as const;
const FACE_SHADE = 0.55;
const BASIN_SHADE = 0.35;
const ROOF_HEIGHT = 36;
const WALK_FROM = -4;
const WALK_TO = 1;
const WALL_TILES = 3;
const FILLER_SHARE = 0.06;
const DEEPEST_WALL = 255;
const WIDEST_STAIR = 4;
const ROOF_MARK = 255;
const LARGEST_OPENING = 4;
const OPENING = { deepest: 0.12, ground: 0.6, steps: 1.5, brightest: 150 } as const;
const DOOR_NEAR = 28;
const ROOM_SIDE = ROOM_TILES * TILE_PX;
const FRAMED = ROOM_SIDE + 2;
const PIXEL_WAYS = [1, -1, ROOM_SIDE, -ROOM_SIDE];
const ROOM_SIZE = { cols: ROOM_TILES, rows: ROOM_TILES, width: ROOM_SIDE, height: ROOM_SIDE };

const GLASS_CHANNELS = 4;
const GLASS_COLORS: ReadonlyMap<string, readonly [number, number, number]> = new Map([['sky', [255, 255, 255]], ['warm', [255, 190, 104]]]);
const GLASS_GAIN = { most: 2.6, goal: 235 };
const DIMMEST_GLASS = 40;
const FIVE_BITS = 31;
const FULL_CHANNEL = 255;
const OPEN_REACH = 7;
const PAINTED_MARK = 128;
const DOOR_FLOOR_MARK = 192;
const BLACK_PIXEL = [0, 0, 0, FULL_CHANNEL] as const;
const PANE_GAIN = { goal: 0.62, most: 2.6 };
const DEEPEST_WINDOW = 56;
const DOOR_POSTS = { foot: 11, lowest: 15, width: 5 } as const;
const DOOR_ROWS = { post: 9, widens: 8, threshold: 13, end: 20, least: 0.6, wide: 14 } as const;
const DOOR_OPENING = { halfWidth: 11, from: -4, to: 15, brightest: 0.78 } as const;
const DOORWAY_FRAME = 18;
const FLOOR_BEFORE = { halfWidth: 16, from: 18, to: 42, brightest: 215, plain: 0.5 } as const;
const DARKEST_FLOOR = 64;
const LEAST_OPENING = 120;
const DOORWAY_WIDTHS: ReadonlyMap<RoomLightKind, number> = new Map([['door', 13], ['daylight', 11]]);
const WHITE = [1, 1, 1] as const;
const WAYS: ReadonlyMap<RoomLightWay, readonly [number, number]> = new Map([['south', [0, 1]], ['north', [0, -1]], ['east', [1, 0]], ['west', [-1, 0]]]);
const DAYLIGHT_SHARES: ReadonlyMap<RoomLightKind, number> = new Map([['window', 1], ['opening', 1.2], ['daylight', 1], ['door', 0.8]]);
const HEARTH_FRONT = 14;
const FORGE_FRONT = 34;
const LIVE_KINDS: ReadonlySet<RoomLightKind> = new Set(['torch', 'brazier', 'wall-lamp', 'bowl']);

const FLAMES: ReadonlyMap<number, string> = new Map([[0x1c0, 'torch'], [0x1c2, 'brazier'], [0x1c6, 'wall-lamp'], [0x1c7, 'wall-lamp']]);

const LEDGE_LAMP = { higher: 10, farther: 0.7, few: 2, fills: 2.5, dims: 0.6 } as const;
const LAMP_FLOOR_TILES = 6;
const LOW_WALL = { look: 2, fewest: 3, solid: 9, between: 0.5, bands: [[0, 4], [27, 36], [59, 63]] } as const;

export {
  LAMP_FLOOR_TILES, LEDGE_LAMP, LOW_WALL,
  DARKEST_FLOOR, DOOR_FLOOR_MARK, DOOR_OPENING, DOORWAY_FRAME, DOOR_POSTS, DOOR_ROWS, FLOOR_BEFORE, DOORWAY_WIDTHS, LEAST_OPENING,
  BASE_DEPTH, BASE_FADE, BASE_FALL, BASE_REACH, BASE_ROUND, LEAST_BASE_SHADE, NEAR_CELLS, OWN_MARK, SHADE_MARKS, SIDE_LENGTH, SIDE_SHARE, SIDE_SOFT_PX, SIDE_TAPS, SIDE_WAY, UNDER_TOP,
  DOOR_NEAR, LARGEST_OPENING, OPENING,
  AROUND, FLOOR_REPEATS, LIKE_FLOOR, BLACK_PICTURE, BLACK_PIXEL, DAYLIGHT_SHARES, DEEPEST_WALL, DEEPEST_WINDOW, DIMMEST_GLASS, FILLER_SHARE, FIVE_BITS, FULL_CHANNEL, FLAMES, FORGE_FRONT, GLASS_CHANNELS, GLASS_COLORS, GLASS_GAIN, HEARTH_FRONT, LARGEST_STANDING, LIVE_KINDS, LOWER_FLOOR, DEEPEST_FLOOR, FLOOR_LOOK, LEDGE_WAYS, LOWEST_LEDGE, RAIL_LOOK, WALL_FOOT, WALL_BLEND, HALF_TILE, BESIDE, NO_LOOK, FRAMED, LIFT, LONGEST_GAP, SHORT_GAP, RUN_OUT_PX, CORNER_PX, CORNER_NORMAL, DIAGONAL_STEP, OVERHANG, FACE_SHADE, BASIN_SHADE, MARK_FACTOR, NOTHING, OPEN_REACH, PAINTED_MARK, PALETTE_COLORS, PANE_GAIN, PIXEL_WAYS, PALETTE_MASK,
  PALETTE_SHIFT, ROOF_HEIGHT, ROOF_MARK, ROOM_CELLS, ROOM_SIDE, ROOM_SIZE, ROOM_TILES, STANDING_HEIGHT, STANDING_NATURES, STANDING_SOFT_PX, TILE_NUMBER,
  BARE_WALLS, FLOOR_NATURES, FLOOR_PATTERN, FLOOR_REACHES, FLOOR_ROW_REACH, FLOOR_VOTES, INSIDE_SHARE, LEFT_PIXEL, QUARTER_TILES, WALK_FROM, WALK_TO, WALL_NATURES, WALL_TILES, WAYS, WHITE, WIDEST_STAIR,
};
