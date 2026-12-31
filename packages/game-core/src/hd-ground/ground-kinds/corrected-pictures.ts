/* @layer bridge-wasm @kind logic */
import type { AreaTiles } from '../../shadow-casting/area-tiles';
import { BEHIND_BIT, TILE_PIXELS } from '../../shadow-casting/area-tiles/area-tiles.constants';
import type { CorrectedPictures } from './ground-kinds.type';

const correctedPictures = ({ corrected, withoutShadows }: AreaTiles): CorrectedPictures => {
  const { places = new Uint16Array(), drawn = new Uint8Array(), bare = drawn } = corrected ?? {}, pictures = withoutShadows ? bare : drawn;
  return {
    places: Array.from({ length: places.length >> 1 }, (_, at) => [places[at * 2] ?? 0, places[at * 2 + 1] ?? 0] as const),
    inksOf: (picture) => pictures.slice(picture * TILE_PIXELS, (picture + 1) * TILE_PIXELS).map((ink) => ink & ~BEHIND_BIT),
  };
};

export { correctedPictures };
