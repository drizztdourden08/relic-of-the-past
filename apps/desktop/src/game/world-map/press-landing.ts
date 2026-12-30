/* @layer renderer-lib @kind logic */
import { wasmHostBirdChoose } from '@rotp/game-core';
import type { WorldMark } from '@app/compounds/HudWorldMap/HudWorldMap.type';
import { useMapPageStore } from '@app/stores/map-page-store';
import { useWorldMapStore } from '@app/stores/world-map-store';
import { BIRD_REACH } from './world-page.constants';

const pressLanding = (marks: readonly WorldMark[], spot: { x: number; y: number }): void => {
  const reach = BIRD_REACH / useMapPageStore.getState().zoom;
  const far = ({ x, y }: WorldMark): number => Math.hypot(x - spot.x, y - spot.y);
  const [near] = marks.filter((mark) => mark.kind === 'bird' && far(mark) <= reach).sort((one, other) => far(one) - far(other));
  if (near?.number === undefined) return;
  const { side, here, landing, chooseLanding } = useWorldMapStore.getState();
  if (near.number === landing) wasmHostBirdChoose(landing, side ?? here);
  else chooseLanding(near.number, side);
};

export { pressLanding };
