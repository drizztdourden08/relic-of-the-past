/* @layer renderer-components @kind hook */
import { useRef } from 'react';
import { armHdWeather, armLightScene, flameClock, weatherNow } from '@rotp/game-core';
import type { WeatherKind } from '@rotp/game-core';
import { liveSettingsNow } from '@app/game/live-settings';
import { weatherLayersNow, weatherPartsNow } from '@app/game/picture-parts';
import { effectsRest } from '@app/game/picture-swap';
import { useDayClockStore } from '@app/stores/day-clock-store';
import { createWeatherPicture } from './create-weather-picture';
import { drawWeatherPicture } from './draw-weather-picture';
import { flameNow } from './flame-now';
import { keepPace } from './keep-pace';
import { rainVolumes } from './rain-volumes';
import { useCanvasOverlayLoop } from './useCanvasOverlayLoop';
import { LESS_MOTION_QUERY, WEATHER_USER } from './useHdWeatherLoop.constants';
import type { HdWeatherLoopParams, WeatherPicture } from './useHdWeatherLoop.type';
import { FIRST_PATIENCE, PICTURE_STEPS } from './useShadowCastingLoop.constants';
import type { LitPace } from './useShadowCastingLoop.type';

const isAsked = (): boolean => {
  const settings = liveSettingsNow();
  return settings?.hdWeather === true && !settings.vanillaSafe;
};

const isGentle = (): boolean => liveSettingsNow()?.dimFlashes === true || window.matchMedia(LESS_MOTION_QUERY).matches;

const pictureBelow = (water: HTMLCanvasElement | null, plain: HTMLCanvasElement | null): HTMLCanvasElement | null =>
  (water?.hidden === false ? water : plain);

const useHdWeatherLoop = (params: HdWeatherLoopParams): void => {
  const { status, isWanted, canvasKey, canvasRef, pictureNow, waterCanvasRef, weatherCanvasRef } = params;
  const weatherRef = useRef<WeatherPicture | null>(null);
  const armedRef = useRef<string | null>(null);
  const paceRef = useRef<LitPace>({ slowFrames: 0, frames: 0, lastTime: 0, step: 0, calmRounds: 0, patience: FIRST_PATIENCE, isTrying: false });

  useCanvasOverlayLoop<WeatherPicture>({
    status,
    effect: 'weather',
    isWanted,
    canvasKey,
    gameCanvasRef: canvasRef,
    fxCanvasRef: weatherCanvasRef,
    rendererRef: weatherRef,
    setup: () => { armedRef.current = null; },
    createRenderer: createWeatherPicture,
    onFrame: ({ renderer: weather, fxCanvas, time }) => {
      const arm = (layers: readonly WeatherKind[] | null): void => {
        const wanted = layers?.join() ?? null;
        if (armedRef.current === wanted) return;
        armHdWeather(layers);
        armLightScene(WEATHER_USER, layers ? 'record' : 'off');
        armedRef.current = wanted;
        if (!layers && !effectsRest()) weatherNow.reset();
      };
      if (effectsRest()) {
        weather.sound.stop();
        arm(null);
        fxCanvas.hidden = true;
        return;
      }
      const pace = paceRef.current, step = PICTURE_STEPS[pace.step], picture = pictureBelow(waterCanvasRef.current, pictureNow(time));
      if (!isAsked() || !step || !picture) {
        if (isAsked()) keepPace(pace, time);
        arm(null);
        weather.sound.stop();
        fxCanvas.hidden = true;
        return;
      }
      arm(weatherLayersNow());
      weatherNow.setFlame(flameClock.tick(flameNow(), time));
      weatherNow.setGentle(isGentle());
      const settings = liveSettingsNow();
      weatherNow.setShowers(settings?.rainShowers ?? 'off', settings?.showerGapMinutes ?? 0);
      weatherNow.setParts(weatherPartsNow());
      weatherNow.setHour(useDayClockStore.getState().hour);
      const isDrawn = drawWeatherPicture({ weather, picture, longestSide: step.longestSide, time });
      fxCanvas.hidden = !isDrawn;
      weather.sound.follow(rainVolumes(liveSettingsNow()));
      if (isDrawn) keepPace(pace, time);
    },
  });
};

export { useHdWeatherLoop };
