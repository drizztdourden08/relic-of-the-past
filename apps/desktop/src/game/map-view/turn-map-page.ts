/* @layer renderer-lib @kind logic */
import type { HudMapEffect } from '@rotp/hud';
import { ZOOM_STEP, useMapPageStore } from '@app/stores/map-page-store';
import { FLOOR_ENTRY } from './map-page.constants';

const turnMapPage = (effect: HudMapEffect): void => {
  const { zoom, shown: { floor, floors }, showFloor, zoomTo } = useMapPageStore.getState();
  if (effect.do === 'show-floor') return showFloor(Number(effect.floor.slice(FLOOR_ENTRY.length)));
  if (effect.do === 'step-zoom') return zoomTo(effect.by > 0 ? zoom * ZOOM_STEP : zoom / ZOOM_STEP);
  const next = floors[floors.indexOf(floor) + effect.by];
  return next === undefined ? undefined : showFloor(next);
};

export { turnMapPage };
