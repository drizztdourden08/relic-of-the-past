/* @layer renderer-components @kind types */
import type React from 'react';
import type { LiveWeather, WeatherRenderer } from '@rotp/game-core';

interface HdWeatherLoopParams {
  status: string;
  canvasKey: number;
  canvasRef: React.RefObject<HTMLCanvasElement | null>;
  fxCanvasRef: React.RefObject<HTMLCanvasElement | null>;
  shadowCanvasRef: React.RefObject<HTMLCanvasElement | null>;
  weatherCanvasRef: React.RefObject<HTMLCanvasElement | null>;
}

interface WeatherPicture {
  renderer: WeatherRenderer;
  live: LiveWeather;
  dispose: () => void;
}

interface WeatherPictureFrame {
  weather: WeatherPicture;
  picture: HTMLCanvasElement;
  longestSide: number;
  time: number;
  isGentle: boolean;
}

export type { HdWeatherLoopParams, WeatherPicture, WeatherPictureFrame };
