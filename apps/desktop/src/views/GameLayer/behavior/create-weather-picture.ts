/* @layer renderer-components @kind logic */
import { armHdWeather, armLightScene, createRainSound, createWeatherRenderer, weatherNow } from '@rotp/game-core';
import { WEATHER_USER } from './useHdWeatherLoop.constants';
import type { WeatherPicture } from './useHdWeatherLoop.type';

const createWeatherPicture = (canvas: HTMLCanvasElement): WeatherPicture | null => {
  const renderer = createWeatherRenderer(canvas);
  if (!renderer) return null;
  const sound = createRainSound();
  return {
    renderer,
    sound,
    dispose: () => {
      sound.stop();
      armHdWeather(null);
      weatherNow.reset();
      armLightScene(WEATHER_USER, 'off');
      renderer.dispose();
    },
  };
};

export { createWeatherPicture };
