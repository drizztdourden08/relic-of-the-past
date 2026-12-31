/* @layer renderer-components @kind hook */
import { useRef } from 'react';
import type { RoomWater } from './useHdWater.type';
import { useHdGround } from './useHdGround';
import { useHdWaterFeed } from './useHdWaterFeed';
import { useHdWaterLoop } from './useHdWaterLoop';
import { useHdWeatherLoop } from './useHdWeatherLoop';
import type { PictureEffectsParams } from './usePictureEffects.type';
import { useShadowCastingLoop } from './useShadowCastingLoop';

const usePictureEffects = (params: PictureEffectsParams): void => {
  const { hasLight, hasGround, hasWater, hasWeather, status, canvasKey, canvasRef, fxCanvasRef, shadowCanvasRef, groundCanvasRef, waterCanvasRef, weatherCanvasRef } = params;
  const roomWaterRef = useRef<RoomWater | null>(null), shared = { status, canvasKey, canvasRef };
  const { pictureNow, plainNow } = useHdGround({ ...shared, isWanted: hasGround, fxCanvasRef, groundCanvasRef });
  useHdWaterFeed({ status, canvasKey, isWanted: hasWater });
  useShadowCastingLoop({ ...shared, isWanted: hasLight, pictureNow, plainNow, groundCanvasRef, shadowCanvasRef, roomWaterRef });
  useHdWaterLoop({ ...shared, isWanted: hasWater, pictureNow, shadowCanvasRef, waterCanvasRef, roomWaterRef });
  useHdWeatherLoop({ ...shared, isWanted: hasWeather, pictureNow, waterCanvasRef, weatherCanvasRef });
};

export { usePictureEffects };
