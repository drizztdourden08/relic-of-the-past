/* @layer renderer-components @kind logic */
import { readCoreLight, readCoreWeather, viewOrigin } from '@rotp/game-core';
import { wasmGetViewportInfo } from '@app/game';
import { litSize } from './lit-size';
import type { WeatherPictureFrame } from './useHdWeatherLoop.type';

const drawWeatherPicture = ({ weather, picture, longestSide, time, isGentle }: WeatherPictureFrame): boolean => {
  const core = readCoreWeather(), light = readCoreLight(), viewport = wasmGetViewportInfo();
  if (!core || !light?.isFresh || !viewport) return false;
  const { viewLeft, viewTop } = viewOrigin(viewport);
  const { width, height } = litSize(picture, longestSide);
  weather.renderer.resize(width, height);
  return weather.live.draw({ core, time, isGentle, view: { picture, mask: light.mask, world: [viewLeft, viewTop] } });
};

export { drawWeatherPicture };
