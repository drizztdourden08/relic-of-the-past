/* @layer bridge-wasm @kind logic */
import type { RoomLight } from '@rotp/game-data';
import { DOORWAY_WIDTHS, LEAST_OPENING } from './room-scene.constants';
import type { GlassPixel } from './room-scene.type';

const doorwayWidth = ({ kind }: RoomLight, pixels: readonly GlassPixel[]): number =>
  (kind === 'door' && pixels.length < LEAST_OPENING ? 0 : DOORWAY_WIDTHS.get(kind) ?? 0);

export { doorwayWidth };
