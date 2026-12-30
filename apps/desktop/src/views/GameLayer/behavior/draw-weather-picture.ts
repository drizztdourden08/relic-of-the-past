/* @layer renderer-components @kind logic */
import { readCoreLight, viewOrigin, weatherNow } from '@rotp/game-core';
import { wasmGetViewportInfo } from '@app/game';
import { landGoesOn } from './land-goes-on';
import { litSize } from './lit-size';
import type { WeatherPictureFrame } from './useHdWeatherLoop.type';
import { FIRST_GROUND_ROW } from './useShadowCastingLoop.constants';

const drawWeatherPicture = ({ weather, picture, longestSide, time }: WeatherPictureFrame): boolean => {
  const state = weatherNow.at(time), share = 1 - weatherNow.litShare(time);
  const { rain, gloom, wet, pools, clouds, mist, canopy, grove, flash } = state;
  if (rain + gloom + wet + pools + clouds + mist + canopy + grove + flash.strength <= 0 || share <= 0) return false;
  const light = readCoreLight(), viewport = wasmGetViewportInfo();
  if (!light?.isFresh || !viewport) return false;
  const { viewLeft, viewTop } = viewOrigin(viewport);
  const { blackLeft, blackTop, blackRight, blackBottom } = viewport;
  const { width, height } = litSize(picture, longestSide);
  weather.renderer.resize(width, height);
  const feet = light.casts.map(({ ground, bottom, height: lift }, at) => ({ number: at + 1, row: ground >= 0 ? ground : bottom + 1 + lift }));
  weather.renderer.render({
    picture, feet, mask: light.mask, world: [viewLeft, viewTop + FIRST_GROUND_ROW], state, share, goesOn: landGoesOn(),
    drawnBox: [blackLeft, blackTop, light.mask.width - blackRight, light.mask.height - blackBottom],
  });
  return true;
};

export { drawWeatherPicture };
