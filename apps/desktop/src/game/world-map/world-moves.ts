/* @layer renderer-lib @kind logic */
import type { WorldMapSide, WorldMapSight } from '@rotp/game-core';
import type { WorldMoves } from '@app/compounds/HudWorldMap';
import { useHudSettingsStore } from '@app/stores/hud-settings-store';
import { useMapPageStore } from '@app/stores/map-page-store';
import { useWorldMapStore } from '@app/stores/world-map-store';
import { togglePin } from './toggle-pin';
import { worldSight } from './world-sight';
import { PIN_REACH } from './world-page.constants';

const lookFrom = (at: { x: number; y: number }, zoom: number): void => {
  const { x, y } = worldSight(at, zoom);
  useWorldMapStore.getState().lookAt({ x, y });
};

const worldMoves = (side: WorldMapSide, sightNow: () => WorldMapSight): WorldMoves => ({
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
  press: ({ x, y }) => {
    const { mapPins } = useHudSettingsStore.getState();
    const worldMapPins = togglePin(mapPins, { side, x, y }, PIN_REACH / useMapPageStore.getState().zoom);
    window.dispatchEvent(new CustomEvent('settings:change', { detail: { worldMapPins } }));
  },
});

export { worldMoves };
