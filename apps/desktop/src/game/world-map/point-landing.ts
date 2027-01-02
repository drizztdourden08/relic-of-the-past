/* @layer renderer-lib @kind logic */
import { wasmHostBirdPoint } from '@rotp/game-core';
import { useWorldMapStore } from '@app/stores/world-map-store';

const pointLanding = (): void => {
  const { landing, side, here } = useWorldMapStore.getState();
  if (landing !== null) wasmHostBirdPoint(landing, side ?? here);
};

export { pointLanding };
