/* @layer renderer-lib @kind logic */
import { loadWorldAtlas } from '@rotp/game-data/world-atlas';
import { buildAtlasGraph, movedAtlas } from '@rotp/navigation';
import type { AtlasGraph, AtlasMoves } from '@rotp/navigation';
import { findLeg } from './find-leg';
import type { PathOrderSlip, PathReplySlip, WorkerAtlas } from './path-guide.type';

const loadAtlas = async (): Promise<WorkerAtlas> => {
  const files = await loadWorldAtlas();
  const checks = Object.assign({}, ...files.map(({ checks: held = {} }) => held)) as WorkerAtlas['checks'];
  let built: { key: string; graph: AtlasGraph } | null = null;
  const graphOf = (moves: AtlasMoves): AtlasGraph => {
    const key = JSON.stringify(moves);
    if (built?.key !== key) built = { key, graph: buildAtlasGraph(movedAtlas(files, moves)) };
    return built.graph;
  };
  graphOf({});
  return { checks, graphOf };
};

const atlas = loadAtlas();

addEventListener('message', ({ data }: MessageEvent<PathOrderSlip>) => {
  void atlas.then((loaded) => {
    const slip: PathReplySlip = { id: data.id, reply: findLeg({ graph: loaded.graphOf(data.moves), checks: loaded.checks }, data) };
    postMessage(slip);
  });
});
