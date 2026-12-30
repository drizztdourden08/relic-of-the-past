/* @layer renderer-lib @kind logic */
import { atlasFor } from './atlas-for';
import { findLeg } from './find-leg';
import type { PathOrderSlip, PathReplySlip } from './path-guide.type';

addEventListener('message', ({ data }: MessageEvent<PathOrderSlip>) => {
  void atlasFor(data.moves).then((atlas) => {
    const slip: PathReplySlip = { id: data.id, reply: findLeg(atlas, data) };
    postMessage(slip);
  });
});
