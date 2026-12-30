/* @layer renderer-lib @kind logic */
import { loadWorldAtlas } from '@rotp/game-data/world-atlas';
import { buildAtlasGraph, withMoves } from '@rotp/navigation';
import type { AtlasMoves } from '@rotp/navigation';
import type { PathAtlas } from './path-guide.type';

const files = loadWorldAtlas();
let made: { key: string; atlas: Promise<PathAtlas> } | null = null;

const makeAtlas = async (moves: AtlasMoves): Promise<PathAtlas> => {
  const moved = withMoves(await files, moves);
  return { graph: buildAtlasGraph(moved), checks: Object.assign({}, ...moved.map(({ checks = {} }) => checks)) as PathAtlas['checks'] };
};

const atlasFor = (moves: AtlasMoves = {}): Promise<PathAtlas> => {
  const key = JSON.stringify(moves);
  if (made?.key !== key) made = { key, atlas: makeAtlas(moves) };
  return made.atlas;
};

export { atlasFor };
