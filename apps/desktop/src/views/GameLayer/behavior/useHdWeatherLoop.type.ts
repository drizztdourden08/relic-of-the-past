/* @layer renderer-components @kind types */
import type React from 'react';
import type { RainSound, WeatherRenderer } from '@rotp/game-core';

interface HdWeatherLoopParams {
  status: string;
  isWanted: boolean;
  canvasKey: number;
  canvasRef: React.RefObject<HTMLCanvasElement | null>;
  fxCanvasRef: React.RefObject<HTMLCanvasElement | null>;
  waterCanvasRef: React.RefObject<HTMLCanvasElement | null>;
  weatherCanvasRef: React.RefObject<HTMLCanvasElement | null>;
}

interface WeatherPicture {
  renderer: WeatherRenderer;
  sound: RainSound;
  dispose: () => void;
}

interface WeatherPictureFrame {
  weather: WeatherPicture;
  picture: HTMLCanvasElement;
  longestSide: number;
  time: number;
}

export type { HdWeatherLoopParams, WeatherPicture, WeatherPictureFrame };
