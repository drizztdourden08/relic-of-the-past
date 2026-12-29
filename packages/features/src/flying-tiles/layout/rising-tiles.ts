/* @layer shared-features @kind logic */
import type { FlyingTilesSweep } from '../flying-tiles.type';
import { inSweepOrder } from './in-sweep-order';
import { MAX_RISING, TILE_SIDE, WHOLE_FIRST } from './layout.constants';
import type { Drawing, SmallTile } from './layout.type';

const pressedIn = ({ x, y }: SmallTile, { has }: Drawing): number => [has(x, y), has(x + 1, y), has(x, y + 1), has(x + 1, y + 1)].filter(Boolean).length;

const onGrid = ({ x, y }: SmallTile): boolean => x % TILE_SIDE === 0 && y % TILE_SIDE === 0;

const apart = (a: SmallTile, b: SmallTile): boolean => Math.abs(a.x - b.x) >= TILE_SIDE || Math.abs(a.y - b.y) >= TILE_SIDE;

const inRoom = ({ x, y }: SmallTile, { width, height }: Drawing): boolean => x + TILE_SIDE <= width && y + TILE_SIDE <= height;

const candidates = (drawing: Drawing, pressed: number): SmallTile[] => {
  const found = drawing.tiles.filter((tile) => inRoom(tile, drawing) && pressedIn(tile, drawing) === pressed);
  return [...found.filter(onGrid), ...found.filter((tile) => !onGrid(tile))];
};

const bigTiles = (drawing: Drawing): SmallTile[] =>
  WHOLE_FIRST.reduce<SmallTile[]>((kept, pressed) => {
    if (kept.length >= MAX_RISING) return kept;
    return candidates(drawing, pressed).reduce((all, tile) => (all.every((other) => apart(tile, other)) ? [...all, tile] : all), kept);
  }, []);

const evenPairs = (tiles: readonly SmallTile[]): SmallTile[] => {
  if (tiles.length <= MAX_RISING) return [...tiles];
  const pairs = Math.floor(tiles.length / 2);
  const kept = MAX_RISING / 2;
  return Array.from({ length: kept }, (_, index) => Math.floor((index * pairs) / kept)).flatMap((pair) => tiles.slice(pair * 2, pair * 2 + 2));
};

const risingTiles = (drawing: Drawing, sweep: FlyingTilesSweep): SmallTile[] => evenPairs(inSweepOrder(bigTiles(drawing), drawing, sweep));

export { risingTiles };
