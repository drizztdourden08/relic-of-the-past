/* @layer bridge-wasm @kind logic */
import { numberCall } from '../../bridge/wasm-call';
import type { Body, LifeFrame } from './water-life.type';
import { LINK } from './water-life.constants';
import { wetTileMask } from './wet-tile-mask';

const tellTile = (x: number, y: number, [upper, lower]: readonly [upper: number, lower: number]): boolean =>
  numberCall('WasmRoomWetTile', 0, { argTypes: ['number', 'number', 'number', 'number'], args: [x, y, upper, lower] }) !== 0;

const wadingLink = ({ shown }: LifeFrame, bodies: readonly Body[]): Body | null => {
  const link = shown.hasStill ? bodies.find(({ cast }) => cast.kind === LINK) : undefined;
  return link?.isAtWater && link.depth === 'shallow' ? link : null;
};

const cellUnder = ({ ground, home }: LifeFrame['places'][number], x: number, y: number): { cell: number; x: number; y: number } | null => {
  const across = x - home[0], down = y - home[1], col = Math.floor(across / 8), row = Math.floor(down / 8);
  const isInside = col >= 0 && row >= 0 && col < ground.cols && row < ground.rows;
  return ground.isRoom && ground.plane === 'ground' && isInside ? { cell: row * ground.cols + col, x: across % 8, y: down % 8 } : null;
};

const roomWetTile = (frame: LifeFrame, bodies: readonly Body[]): boolean => {
  const { places, left, top } = frame;
  if (!places.some((place) => place.isRoom)) return false;
  const link = wadingLink(frame, bodies);
  if (!link) {
    tellTile(0, 0, [0, 0]);
    return false;
  }
  for (const place of places) {
    const found = cellUnder(place, Math.floor(link.x + left), Math.floor(link.foot - 1 + top));
    if (found) return tellTile(found.x, found.y, wetTileMask(place.ground, found.cell));
  }
  return false;
};

export { roomWetTile };
