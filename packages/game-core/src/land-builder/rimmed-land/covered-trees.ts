/* @layer bridge-wasm @kind logic */
import type { ShadowObject } from '../../shadow-casting-types';
import { TILE_PX } from '../../shadow-casting/area-tiles';
import type { AreaPixels } from '../../shadow-casting/area-tiles';
import { tileCorners, tileIndex, tileKey } from '../../shadow-casting/object-finding';
import type { FoundObject } from '../../shadow-casting/object-finding';
import { COVERED_TREE, RIM_TILES } from './rimmed-land.constants';

type TreeBox = readonly [left: number, top: number, right: number, bottom: number];

const boxOf = ({ object: { cols, rows }, x, y }: FoundObject): TreeBox => {
  const left = x / TILE_PX + RIM_TILES, top = y / TILE_PX + RIM_TILES;
  return [left, top, left + cols, top + rows];
};

const isTree = ({ cols, parts }: ShadowObject): boolean => cols === COVERED_TREE.cols && parts.some(({ material }) => material === 'leaves');

const isByBorder = ([col, row]: readonly [number, number], { cols, rows }: AreaPixels): boolean => {
  const reach = RIM_TILES + COVERED_TREE.reach;
  return col < reach || row < reach || col + COVERED_TREE.cols > cols - reach || row + COVERED_TREE.rows > rows - reach;
};

const holds = ([left, top, right, bottom]: TreeBox, x: number, y: number): boolean => x >= left && x < right && y >= top && y < bottom;

const showsAt = ({ tiles, cols }: ShadowObject, { hashes, cols: across, rows: down }: AreaPixels, [col, row]: readonly [number, number], before: readonly TreeBox[]): boolean => {
  const near = before.filter(([left, top, right, bottom]) => bottom >= row + COVERED_TREE.rows && left < col + cols && right > col && top < row + COVERED_TREE.rows), land: TreeBox = [0, 0, across, down];
  const open = tiles.flatMap((tile, cell) => (tile === null ? [] : [{ tile, x: col + (cell % cols), y: row + Math.floor(cell / cols) }]))
    .filter(({ x, y }) => holds(land, x, y) && !near.some((box) => holds(box, x, y)));
  const shown = open.filter(({ tile, x, y }) => tileKey(hashes[y * across + x] ?? 0) === tile).length, other = open.length - shown;
  return shown >= (other > 0 ? COVERED_TREE.leastBesideWay : COVERED_TREE.leastShown) && other <= shown * COVERED_TREE.mostOther;
};

const coveredTrees = (objects: readonly ShadowObject[], rimmed: AreaPixels, found: readonly FoundObject[]): readonly FoundObject[] => {
  const trees = objects.filter(isTree), before = found.filter(({ object }) => isTree(object)).map(boxOf), covered: FoundObject[] = [];
  const index = tileIndex(rimmed), guesses = trees.flatMap((object) => tileCorners(object, index, rimmed.cols, COVERED_TREE.leastShown).filter((corner) => isByBorder(corner, rimmed)).map((corner) => ({ object, corner })));
  for (const { object, corner } of guesses.sort((one, other) => other.corner[1] - one.corner[1])) {
    if (!showsAt(object, rimmed, corner, before)) continue;
    const x = (corner[0] - RIM_TILES) * TILE_PX, y = (corner[1] - RIM_TILES) * TILE_PX, tree: FoundObject = { key: `behind ${object.id}@${String(x)},${String(y)}`, object, x, y, isMirrored: false, isCovered: true };
    covered.push(tree);
    before.push(boxOf(tree));
  }
  return covered;
};

export { coveredTrees };
