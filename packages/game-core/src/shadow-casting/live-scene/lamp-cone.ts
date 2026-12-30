/* @layer bridge-wasm @kind logic */
import type { CoreLightFrame, CoreRoom } from '../core-frame';
import type { RoomCone } from '../renderer';
import { FACING_WAYS, HAND_AHEAD_PX, HAND_UP_PX, LINK_KIND } from './live-scene.constants';

const lampCone = ({ hasCone, facing }: CoreRoom, { casts }: CoreLightFrame): RoomCone | null => {
  const link = casts.find(({ kind }) => kind === LINK_KIND), way = FACING_WAYS[facing];
  if (!hasCone || !link || !way || link.right < link.left) return null;
  const foot = link.ground >= 0 ? link.ground : link.bottom + 1;
  return { x: (link.left + link.right + 1) / 2 + way[0] * HAND_AHEAD_PX, y: foot - HAND_UP_PX + way[1] * HAND_AHEAD_PX, way };
};

export { lampCone };
