/* @layer bridge-wasm @kind logic */
import type { AtlasFile } from '@rotp/game-data/world-atlas';
import type { AtlasMoves, AtlasPlaces } from './atlas-moves.type';
import { moveChecks } from './move-checks';
import { moveWays } from './move-ways';
import { movedPassages } from './moved-passages';

const withMoves = (files: readonly AtlasFile[], moves: AtlasMoves): readonly AtlasFile[] => {
  const places: AtlasPlaces = Object.assign({}, ...files.map((file) => file.places)) as AtlasPlaces;
  const passages = movedPassages(places, moves);
  return files.map((file) => ({
    ...file,
    places: Object.fromEntries(Object.entries(file.places).map(([id, record]) => [id, moveWays(id, record, passages)])),
    ...(file.checks ? { checks: moveChecks(places, file.checks, moves, passages) } : {}),
  }));
};

export { withMoves };
