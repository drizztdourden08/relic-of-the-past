/* @layer renderer-components @kind types */
import type { RefObject } from 'react';
import type { PictureWindow } from '@rotp/game-core';
import type { AppSettings } from '@app/settings.type';
import type { BufferSize, DisplaySize } from '../GameLayer.type';

interface WindowShiftParams {
  at: PictureWindow;
  bufSize: BufferSize;
  align: AppSettings['pictureAlign'];
  dot: { w: number; h: number };
}

interface WindowShift {
  /** How far the frame moves so its window stands where the picture stands. */
  x: number;
  y: number;
  /** The corner of the frame, seen from the corner of the window. */
  left: number;
  top: number;
}

interface WindowPlaceParams {
  containerRef: RefObject<HTMLDivElement | null>;
  bufSize: BufferSize;
  align: AppSettings['pictureAlign'];
  fitSize: DisplaySize;
  isWindow: boolean;
}

export type { WindowPlaceParams, WindowShift, WindowShiftParams };
