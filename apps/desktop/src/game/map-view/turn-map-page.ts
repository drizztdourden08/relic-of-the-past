/* @layer renderer-lib @kind logic */
import type { HudMapEffect } from '@rotp/hud';
import { NEAREST, WHOLE_FLOOR, ZOOM_STEP, useMapPageStore } from '@app/stores/map-page-store';
import { FLOOR_ENTRY } from './map-page.constants';

const stepped = (zoom: number, by: 1 | -1): number => {
  if (by < 0) return zoom / ZOOM_STEP;
  return zoom >= NEAREST ? WHOLE_FLOOR : zoom * ZOOM_STEP;
};

const turnMapPage = (effect: HudMapEffect): void => {
  const { zoom, shown: { floor, floors }, showFloor, zoomTo } = useMapPageStore.getState();
  if (effect.do === 'show-floor') return showFloor(Number(effect.floor.slice(FLOOR_ENTRY.length)));
  if (effect.do === 'step-zoom') return zoomTo(stepped(zoom, effect.by));
  const next = floors[(floors.indexOf(floor) + effect.by + floors.length) % floors.length];
  return next === undefined ? undefined : showFloor(next);
};

export { turnMapPage };
