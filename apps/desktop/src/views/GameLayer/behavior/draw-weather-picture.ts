/* @layer renderer-components @kind logic */
import { readCoreLight, viewOrigin, weatherNow } from '@rotp/game-core';
import { wasmGetViewportInfo } from '@app/game';
import { litSize } from './lit-size';
import type { WeatherPictureFrame } from './useHdWeatherLoop.type';

const drawWeatherPicture = ({ weather, picture, longestSide, time }: WeatherPictureFrame): boolean => {
  const state = weatherNow.at(time), share = 1 - weatherNow.litShare(time);
  if (state.rain + state.clouds + state.mist + state.canopy <= 0 || share <= 0) return false;
  const light = readCoreLight(), viewport = wasmGetViewportInfo();
  if (!light?.isFresh || !viewport) return false;
  const { viewLeft, viewTop } = viewOrigin(viewport);
  const { width, height } = litSize(picture, longestSide);
  weather.renderer.resize(width, height);
  weather.renderer.render({ picture, mask: light.mask, world: [viewLeft, viewTop], state, share });
  return true;
};

export { drawWeatherPicture };
