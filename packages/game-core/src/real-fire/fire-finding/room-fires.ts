/* @layer bridge-wasm @kind logic */
import type { AddedLamp } from '@rotp/game-data';
import type { AreaTiles } from '../../shadow-casting/area-tiles';
import type { FireSpot, FlameTile } from '../real-fire.type';
import { TILE_PX } from '../real-fire.constants';
import { fireTones } from './fire-tones';
import { flameTile } from './flame-tile';
import type { RoomFireSources } from './room-fires.type';
import { standingFires } from './standing-fires';
import { tileFires } from './tile-fires';

const addedTiles = ({ words, left, top }: AddedLamp): FlameTile[] =>
  words.flatMap((row, down) => row.map((word, across) => flameTile(word, across + left / TILE_PX, down + top / TILE_PX)));

const roomFires = ({ words, cols, rows, cgram }: AreaTiles, { room, lights, added }: RoomFireSources): FireSpot[] => {
  const cells = cols * rows;
  const drawn = Array.from(words, (word, cell) => flameTile(word, cell % cols, Math.floor((cell % cells) / cols)));
  const found = [...drawn, ...added.flatMap(addedTiles)].flatMap((tile) => tileFires(tile).map((fire) => ({ ...fire, ...fireTones(cgram, tile.palette) })));
  const spots = [...found, ...standingFires(room, lights)].map((fire): FireSpot => ({ ...fire, id: `${fire.x.toFixed(1)},${fire.y.toFixed(1)}` }));
  return [...new Map(spots.map((spot) => [spot.id, spot])).values()];
};

export { roomFires };
