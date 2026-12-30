/* @layer renderer-components @kind logic */
import { armHdWeather, armLightScene, createLiveWeather, createWeatherRenderer } from '@rotp/game-core';
import { WEATHER_USER } from './useHdWeatherLoop.constants';
import type { WeatherPicture } from './useHdWeatherLoop.type';

const createWeatherPicture = (canvas: HTMLCanvasElement): WeatherPicture | null => {
  const renderer = createWeatherRenderer(canvas);
  if (!renderer) return null;
  return {
    renderer,
    live: createLiveWeather(renderer),
    dispose: () => {
      armHdWeather([]);
      armLightScene(WEATHER_USER, 'off');
      renderer.dispose();
    },
  };
};

export { createWeatherPicture };
