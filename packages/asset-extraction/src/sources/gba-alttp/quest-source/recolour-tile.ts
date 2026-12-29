/* @layer shared-asset-extraction @kind logic */
import { SNES_TILE_PIXELS, SNES_TILE_PLANE_OFFSETS, SNES_TILE_ROWS } from './quest-source.constants';

const planeBit = (tile: Buffer, at: number, pixel: number): number => (tile.readUInt8(at) >>> (7 - pixel)) & 1;

const recolourTile = (tile: Buffer, colourOf: (value: number) => number): Buffer => {
  const recoloured = Buffer.alloc(tile.length);
  for (let row = 0; row < SNES_TILE_ROWS; row++) {
    for (const pixel of SNES_TILE_PIXELS) {
      const value = SNES_TILE_PLANE_OFFSETS.reduce<number>(
        (sum, offset, plane) => sum | (planeBit(tile, row * 2 + offset, pixel) << plane), 0,
      );
      const colour = colourOf(value);
      SNES_TILE_PLANE_OFFSETS.forEach((offset, plane) => {
        const at = row * 2 + offset;
        recoloured[at] = recoloured.readUInt8(at) | (((colour >>> plane) & 1) << (7 - pixel));
      });
    }
  }
  return recoloured;
};

export { recolourTile };
