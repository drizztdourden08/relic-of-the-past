/* @layer bridge-wasm @kind logic */
import type { PartPlace, SceneDraft, SurfacePoint } from './height-scene.type';
import { FULL_MARK } from './height-scene.constants';

const writeSurface = (draft: SceneDraft, place: PartPlace, point: SurfacePoint): void => {
  const { x, y, rise, footing, normalX, normalY } = point;
  if (x < 0 || y < 0 || x >= draft.width || y >= draft.height || !place.covers(x, y)) return;
  const at = y * draft.width + x;
  if (footing < (draft.footing[at] ?? 0)) return;
  draft.footing[at] = footing;
  draft.rise[at] = rise;
  draft.normalX[at] = normalX;
  draft.normalY[at] = normalY;
  draft.leaves[at] = place.part.material === 'leaves' ? FULL_MARK : 0;
};

export { writeSurface };
