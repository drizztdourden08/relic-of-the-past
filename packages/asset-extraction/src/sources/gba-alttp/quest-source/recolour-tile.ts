/* @layer shared-asset-extraction @kind logic */
const TILE_ROWS = 8;
const PLANE_OFFSETS = [0, 1, 16, 17] as const;
const PIXELS = [0, 1, 2, 3, 4, 5, 6, 7] as const;

const planeBit = (tile: Buffer, row: number, plane: number, pixel: number): number =>
  (tile[row * 2 + PLANE_OFFSETS[plane]] >>> (7 - pixel)) & 1;

const recolourTile = (tile: Buffer, colourOf: (value: number) => number): Buffer => {
  const recoloured = Buffer.alloc(tile.length);
  for (let row = 0; row < TILE_ROWS; row++) {
    for (const pixel of PIXELS) {
      const value = PLANE_OFFSETS.reduce((sum, _, plane) => sum | (planeBit(tile, row, plane, pixel) << plane), 0);
      const colour = colourOf(value);
      PLANE_OFFSETS.forEach((offset, plane) => {
        recoloured[row * 2 + offset] |= ((colour >>> plane) & 1) << (7 - pixel);
      });
    }
  }
  return recoloured;
};

export { recolourTile };
