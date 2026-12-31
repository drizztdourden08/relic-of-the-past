/* @layer renderer-components @kind logic */
import { armLightScene, snowNow } from '@rotp/game-core';
import type { SnowShown, SnowView } from '@rotp/game-core';
import { askedSeason } from './asked-season';
import { hasWinter } from './has-winter';
import { snowViewNow } from './snow-view-now';
import { tellCold } from './tell-cold';
import { MOST_ZOOM, SNOW_USER } from './useSeasonSnow.constants';
import type { SnowFrame } from './useSeasonSnow.type';

const zoomOf = ({ clientWidth }: HTMLCanvasElement, across: number): number =>
  Math.max(1, Math.min(MOST_ZOOM, Math.ceil((clientWidth * window.devicePixelRatio) / Math.max(1, across))));

const drawSnow = ({ renderer, live, picture, time }: SnowFrame, view: SnowView): SnowShown | null => {
  const shown = live.follow(view);
  if (!shown || !renderer.render(picture, shown.scene)) return null;
  const { scene: { cover, amount }, fall } = shown;
  snowNow.tell({ time, cover, amount, fall: fall?.amount ?? 0 });
  return shown;
};

const paintSnow = (frame: SnowFrame): boolean => {
  const { live, fall, fallCanvas } = frame, { setting } = askedSeason(live), isAsked = setting !== 'off';
  armLightScene(SNOW_USER, isAsked ? 'recordWithEntries' : 'off');
  const view = isAsked ? snowViewNow(setting, frame) : null, shown = view && hasWinter(view.core.area) ? drawSnow(frame, view) : null;
  tellCold(view);
  fallCanvas.hidden = !shown || !fall.draw(shown.fall, zoomOf(fallCanvas, shown.scene.mask.width));
  return shown !== null;
};

export { paintSnow };
