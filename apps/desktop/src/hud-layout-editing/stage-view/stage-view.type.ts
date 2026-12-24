/* @layer renderer-components @kind types */
import type { Rect } from '@rotp/hud';
import type { PointerEvent as ReactPointerEvent, RefObject } from 'react';

type ZoomLevel = 'fit' | number;

interface StagePan {
  x: number;
  y: number;
}

interface StageZoom {
  level: ZoomLevel;
  pan: StagePan;
  setLevel: (level: ZoomLevel) => void;
  setPan: (pan: StagePan) => void;
}

interface StageFrame {
  paneRef: RefObject<HTMLDivElement | null>;
  stageRef: RefObject<HTMLDivElement | null>;
  scale: number;
  origin: StagePan;
  startPan: (event: ReactPointerEvent) => void;
}

interface StageWheelInput {
  paneRef: RefObject<HTMLElement | null>;
  zoom: StageZoom;
  fit: number;
}

interface RulerTick {
  at: number;
  isMajor: boolean;
}

interface SideGap {
  side: 'top' | 'right' | 'bottom' | 'left';
  size: number;
  line: Rect;
}

interface SideGapInput {
  rect: Rect;
  host: Rect;
}

export type { RulerTick, SideGap, SideGapInput, StageFrame, StagePan, StageWheelInput, StageZoom, ZoomLevel };
