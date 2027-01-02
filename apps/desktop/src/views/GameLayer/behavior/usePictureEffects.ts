/* @layer renderer-components @kind hook */
import { useRef } from 'react';
import type { RoomWater } from './useHdWater.type';
import { useFluidHoles } from './useFluidHoles';
import { useHdGround } from './useHdGround';
import { useHdWaterFeed } from './useHdWaterFeed';
import { useHdWaterLoop } from './useHdWaterLoop';
import { useHdWeatherLoop } from './useHdWeatherLoop';
import type { PictureEffectsParams } from './usePictureEffects.type';
import { useLitCover } from './useLitCover';
import { useSeasonSnow } from './useSeasonSnow';
import { useSeasons } from './useSeasons';
import { useShadowCastingLoop } from './useShadowCastingLoop';
import { useWindLoop } from './useWindLoop';

const usePictureEffects = (params: PictureEffectsParams): void => {
  const { hasLight, hasGround, hasHoles, hasSeasons, hasWater, hasWeather, hasCover, status, canvasKey, canvasRef, fxCanvasRef, shadowCanvasRef, groundCanvasRef, holesCanvasRef, seasonCanvasRef, snowCanvasRef, snowfallCanvasRef, waterCanvasRef, weatherCanvasRef } = params;
  const roomWaterRef = useRef<RoomWater | null>(null), shared = { status, canvasKey, canvasRef };
  useWindLoop(status, [hasLight, hasGround, hasSeasons, hasWater, hasWeather].some(Boolean));
  const ground = useHdGround({ ...shared, isWanted: hasGround, fxCanvasRef, groundCanvasRef });
  const { pictureNow: holesNow, plainNow } = useFluidHoles({ ...shared, ...ground, isWanted: hasHoles, holesCanvasRef });
  const seasonNow = useSeasons({ ...shared, isWanted: hasSeasons, pictureNow: holesNow, seasonCanvasRef });
  const pictureNow = useSeasonSnow({ ...shared, isWanted: hasSeasons, pictureNow: seasonNow, shadowCanvasRef, snowCanvasRef, snowfallCanvasRef });
  useHdWaterFeed({ status, canvasKey, isWanted: hasWater });
  useShadowCastingLoop({ ...shared, isWanted: hasLight, pictureNow, plainNow, fxCanvasRef, shadowCanvasRef, roomWaterRef });
  useHdWaterLoop({ ...shared, isWanted: hasWater, pictureNow, shadowCanvasRef, waterCanvasRef, roomWaterRef });
  useHdWeatherLoop({ ...shared, isWanted: hasWeather, pictureNow, waterCanvasRef, weatherCanvasRef });
  useLitCover({ ...params, isWanted: hasCover });
};

export { usePictureEffects };
