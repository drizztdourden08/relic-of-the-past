/* @layer bridge-wasm @kind constants */
import { INK, KIND } from '../../hd-ground/ground-kinds/ground-kinds.constants';
import type { LandClass } from './season-land.type';

const LAND_CLASS: Record<LandClass, number> = { none: 0, crown: 1, shrub: 2, bush: 3, hedge: 4, grass: 5, standing: 6 };
const HEDGE_PARTS: ReadonlySet<string> = new Set([
  'object-46', 'object-47', 'object-48', 'object-49', 'object-50', 'object-51', 'object-52', 'object-53', 'object-54', 'object-55', 'object-56', 'object-57', 'object-58',
]);
const LONG_HEDGE = 'dw-hedge';
const BUSH_ID = 'bush';
const CROWN_COLS = 8;
const DARK_WORLD_BIT = 0x40;
const MARK_CHANNELS = 4;
const FULL = 255;
const SUNNY = { middle: 128, down: 0.42, reach: 190 } as const;
const LINE_SLACK_PX = 2;
const OPEN_GRASS = 255;
const GREEN_KINDS: ReadonlySet<number> = new Set([KIND.grass, KIND.tall, KIND.stub, KIND.edge, KIND.shade, KIND.detail]);
const OPEN_KINDS: ReadonlySet<number> = new Set([KIND.grass, KIND.stub]);
const STANDING_KINDS: ReadonlySet<number> = new Set([KIND.solid, KIND.bush]);
const GRASS_ENTRIES: ReadonlySet<number> = new Set([0, INK.grass]);
const DICE_TURNS ={ first: 1, second: 2 } as const;

export {
  BUSH_ID, CROWN_COLS, DARK_WORLD_BIT, DICE_TURNS, FULL, GRASS_ENTRIES, GREEN_KINDS, HEDGE_PARTS, LAND_CLASS, LINE_SLACK_PX, LONG_HEDGE, MARK_CHANNELS, OPEN_GRASS, OPEN_KINDS, STANDING_KINDS, SUNNY,
};
