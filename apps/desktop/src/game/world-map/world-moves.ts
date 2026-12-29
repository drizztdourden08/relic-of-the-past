/* @layer renderer-lib @kind logic */
import type { WorldMapSide, WorldMapSight } from '@rotp/game-core';
import type { WorldMoves } from '@app/compounds/HudWorldMap';
import { useMapPageStore } from '@app/stores/map-page-store';
import { useWorldMapStore } from '@app/stores/world-map-store';
import { onLand } from './on-land';
import { pressPin } from './press-pin';
import { worldSight } from './world-sight';

const lookFrom = (at: { x: number; y: number }, zoom: number): void => {
  const { x, y } = worldSight(at, zoom);
  useWorldMapStore.getState().lookAt({ x, y });
};

const worldMoves = (side: WorldMapSide, sightNow: () => WorldMapSight): WorldMoves => ({
  moveBy: (x, y) => {
    const now = sightNow();
    lookFrom({ x: now.x + x, y: now.y + y }, useMapPageStore.getState().zoom);
  },
  steerBy: (x, y, start) => {
    const { cursor, steerTo } = useWorldMapStore.getState();
    const from = cursor ?? start;
    steerTo({ x: onLand(from.x + x), y: onLand(from.y + y) });
  },
  dropCursor: () => useWorldMapStore.getState().dropCursor(),
  zoomBy: (factor, at) => {
    const now = sightNow();
    useMapPageStore.getState().zoomTo(useMapPageStore.getState().zoom * factor);
    const { zoom } = useMapPageStore.getState();
    const part = worldSight(now, zoom).tall / now.tall;
    lookFrom({ x: at.x + (now.x - at.x) * part, y: at.y + (now.y - at.y) * part }, zoom);
  },
  press: ({ x, y }) => pressPin({ side, x, y }),
});

export { worldMoves };
