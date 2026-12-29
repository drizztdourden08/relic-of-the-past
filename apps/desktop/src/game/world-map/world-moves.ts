/* @layer renderer-lib @kind logic */
import type { WorldMapSight } from '@rotp/game-core';
import type { WorldMoves } from '@app/compounds/HudWorldMap';
import { useMapPageStore } from '@app/stores/map-page-store';
import { useWorldMapStore } from '@app/stores/world-map-store';
import { worldSight } from './world-sight';
import { PIN_REACH } from './world-page.constants';

const lookFrom = (at: { x: number; y: number }, zoom: number): void => {
  const { x, y } = worldSight(at, zoom);
  useWorldMapStore.getState().lookAt({ x, y });
};

const worldMoves = (sightNow: () => WorldMapSight): WorldMoves => ({
  moveBy: (x, y) => {
    const now = sightNow();
    lookFrom({ x: now.x + x, y: now.y + y }, useMapPageStore.getState().zoom);
  },
  zoomBy: (factor, at) => {
    const now = sightNow();
    useMapPageStore.getState().zoomTo(useMapPageStore.getState().zoom * factor);
    const { zoom } = useMapPageStore.getState();
    const part = worldSight(now, zoom).tall / now.tall;
    lookFrom({ x: at.x + (now.x - at.x) * part, y: at.y + (now.y - at.y) * part }, zoom);
  },
  press: (at) => useWorldMapStore.getState().togglePin(at, PIN_REACH / useMapPageStore.getState().zoom),
});

export { worldMoves };
