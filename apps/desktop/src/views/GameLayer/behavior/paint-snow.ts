/* @layer renderer-components @kind logic */
import { armLightScene, coldShare, snowNow, weatherNow } from '@rotp/game-core';
import { askedSeason } from './asked-season';
import { seasonWanted } from './season-wanted';
import { snowViewNow } from './snow-view-now';
import { MOST_ZOOM, SNOW_USER } from './useSeasonSnow.constants';
import type { SnowFrame } from './useSeasonSnow.type';

const zoomOf = ({ clientWidth }: HTMLCanvasElement, across: number): number =>
  Math.max(1, Math.min(MOST_ZOOM, Math.ceil((clientWidth * window.devicePixelRatio) / Math.max(1, across))));

const paintSnow = (frame: SnowFrame): boolean => {
  const { renderer, live, fall, picture, fallCanvas, time } = frame, setting = askedSeason(live), isAsked = setting !== 'off';
  armLightScene(SNOW_USER, isAsked ? 'recordWithEntries' : 'off');
  weatherNow.setCold(coldShare(seasonWanted()));
  const view = isAsked ? snowViewNow(setting, frame) : null, shown = view && live.follow(view), isDrawn = shown !== null && renderer.render(picture, shown.scene);
  fallCanvas.hidden = !fall.draw(shown?.fall ?? null, zoomOf(fallCanvas, view?.core.mask.width ?? 1));
  if (isDrawn) snowNow.tell({ time, cover: shown.scene.cover, amount: shown.scene.amount, fall: shown.fall?.amount ?? 0 });
  return isDrawn;
};

export { paintSnow };
