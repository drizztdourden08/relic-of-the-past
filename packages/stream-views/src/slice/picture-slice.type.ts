/* @layer shared-types @kind types */
import type { ViewportInfo } from '@rotp/game-core';
import type { TitleFrame } from '@rotp/game-data';
import type { RouteSize } from '../route/route.type';

type PictureAlign = string;

interface PictureSlice {
  buffer: RouteSize;
  display: RouteSize;
  pixelRatio: number;
  stretch: boolean;
  pixelPerfect: boolean;
  filtering: 'nearest' | 'linear';
  edgeEffect: boolean;
  align: PictureAlign;
}

interface StreamTitle {
  frame: TitleFrame;
  hidden: boolean;
  poly: readonly number[] | null;
  palette: number[] | null;
}

interface StreamFiles {
  look: string;
  open: boolean;
  view: object | null;
  art: Record<string, string>;
}

interface ViewportSlice { info: ViewportInfo | null; title: StreamTitle | null; files: StreamFiles | null }

export type { PictureAlign, PictureSlice, StreamFiles, StreamTitle, ViewportSlice };
