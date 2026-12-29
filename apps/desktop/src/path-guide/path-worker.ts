/* @layer renderer-lib @kind logic */
import { loadWorldAtlas } from '@rotp/game-data/world-atlas';
import { buildAtlasGraph } from '@rotp/navigation';
import { findLeg } from './find-leg';
import type { PathAtlas, PathOrderSlip, PathReplySlip } from './path-guide.type';

const loadAtlas = async (): Promise<PathAtlas> => {
  const files = await loadWorldAtlas();
  return { graph: buildAtlasGraph(files), checks: Object.assign({}, ...files.map(({ checks = {} }) => checks)) as PathAtlas['checks'] };
};

const atlas = loadAtlas();

addEventListener('message', ({ data }: MessageEvent<PathOrderSlip>) => {
  void atlas.then((loaded) => {
    const slip: PathReplySlip = { id: data.id, reply: findLeg(loaded, data) };
    postMessage(slip);
  });
});
