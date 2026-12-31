/* @layer shared-asset-extraction @kind logic */
import { PLANE_PAIR_BYTES, TILE_ROWS } from './changed-picture-source.constants';

const toThreePlanes = (tile: Buffer): Buffer => Buffer.concat([
  tile.subarray(0, PLANE_PAIR_BYTES),
  Buffer.from(Array.from({ length: TILE_ROWS }, (_, row) => tile[PLANE_PAIR_BYTES + row * 2] ?? 0)),
]);

export { toThreePlanes };
