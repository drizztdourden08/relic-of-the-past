/* @layer renderer-components @kind hook */
import { useRef } from 'react';
import { armHdWeather, armLightScene } from '@rotp/game-core';
import { liveSettingsNow } from '@app/game/live-settings';
import { createWeatherPicture } from './create-weather-picture';
import { drawWeatherPicture } from './draw-weather-picture';
import { keepPace } from './keep-pace';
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

const useHdWeatherLoop = (params: HdWeatherLoopParams): void => {
  const { status, canvasKey, canvasRef, fxCanvasRef, shadowCanvasRef, weatherCanvasRef } = params;
  const weatherRef = useRef<WeatherPicture | null>(null);
  const armedRef = useRef(false);
  const paceRef = useRef<LitPace>({ slowFrames: 0, frames: 0, lastTime: 0, step: 0, calmRounds: 0, patience: FIRST_PATIENCE, isTrying: false });

  useCanvasOverlayLoop<WeatherPicture>({
    status,
    canvasKey,
    gameCanvasRef: canvasRef,
    fxCanvasRef: weatherCanvasRef,
    rendererRef: weatherRef,
    setup: () => { armedRef.current = false; },
    createRenderer: createWeatherPicture,
    onFrame: ({ renderer: weather, fxCanvas, time }) => {
      const arm = (isOn: boolean): void => {
        if (armedRef.current === isOn) return;
        armHdWeather(isOn ? ['rain'] : []);
        armLightScene(WEATHER_USER, isOn ? 'record' : 'off');
        armedRef.current = isOn;
      };
      const pace = paceRef.current, step = PICTURE_STEPS[pace.step], plain = fxCanvasRef.current, lit = shadowCanvasRef.current;
      if (!isAsked() || !step || !plain) {
        if (isAsked()) keepPace(pace, time);
        arm(false);
        weather.live.rest();
        fxCanvas.hidden = true;
        return;
      }
      arm(true);
      const picture = lit && !lit.hidden ? lit : plain;
      const isDrawn = drawWeatherPicture({ weather, picture, longestSide: step.longestSide, time, isGentle: isGentle() });
      fxCanvas.hidden = !isDrawn;
      if (isDrawn) keepPace(pace, time);
    },
  });
};

export { useHdWeatherLoop };
