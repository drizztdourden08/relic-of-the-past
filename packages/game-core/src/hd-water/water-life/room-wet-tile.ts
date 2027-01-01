/* @layer bridge-wasm @kind logic */
import { numberCall, voidCall } from '../../bridge/wasm-call';
import { ATLAS_SIDE, SHALLOW, TILES_ACROSS, TILE_NATURE, WATER_ROW } from '../water-ground/water-ground.constants';
import type { WaterGround } from '../water-ground';
import type { Body, LifeFrame } from './water-life.type';
import { LINK } from './water-life.constants';

// The tile, palette, flips and class are the same inputs as the room water class shader.
// A quarter of a tile can show dry stones even when the other pixels are wet.
const wetTileMask = (ground: WaterGround, cell: number): [number, number] => {
  const halves: [number, number] = [0, 0], word = ground.words[cell] ?? 0, tile = word & 1023;
  if (ground.depths[cell] !== SHALLOW || ground.natures[tile] !== TILE_NATURE.wet || ((word >> 10) & 7) !== WATER_ROW) return halves;
  const corner = Math.floor(tile / TILES_ACROSS) * 8 * ATLAS_SIDE + (tile % TILES_ACROSS) * 8;
  for (let y = 0; y < 8; y += 1) for (let x = 0; x < 8; x += 1) {
    const u = word & 0x4000 ? 7 - x : x, v = word & 0x8000 ? 7 - y : y, ink = ground.atlas[corner + v * ATLAS_SIDE + u] ?? 0;
    if (ink && ((ground.kinds.classes[WATER_ROW * 16 + ink] ?? 0) & 7)) halves[y < 4 ? 0 : 1] |= 1 << ((y % 4) * 8 + x);
  }
  return halves;
};

const roomWetTile = ({ places, shown, left, top }: LifeFrame, bodies: readonly Body[]): boolean => {
  if (!places.some((place) => place.isRoom)) return false;
  const link = shown.hasStill && bodies.find(({ cast }) => cast.kind === LINK);
  if (!link || !link.isAtWater || link.depth !== 'shallow') {
    voidCall('WasmRoomWetTile', { argTypes: ['number', 'number', 'number', 'number'], args: [0, 0, 0, 0] });
    return false;
  }
  const x = Math.floor(link.x + left), y = Math.floor(link.foot - 1 + top);
  for (const { ground, home } of places) {
    const across = x - home[0], down = y - home[1], col = Math.floor(across / 8), row = Math.floor(down / 8);
    if (!ground.isRoom || ground.plane !== 'ground' || col < 0 || row < 0 || col >= ground.cols || row >= ground.rows) continue;
    const [upper, lower] = wetTileMask(ground, row * ground.cols + col);
    return numberCall('WasmRoomWetTile', 0, { argTypes: ['number', 'number', 'number', 'number'], args: [across % 8, down % 8, upper, lower] }) !== 0;
  }
  return false;
};

export { roomWetTile, wetTileMask };
