/* @layer shared-types @kind types */
import type { ShadowCastingProject, ViewportInfo } from '@rotp/game-core';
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
  shadowCasting: boolean;
  shadowProject: ShadowCastingProject | null;
  align: PictureAlign;
}

interface StreamTitle {
  frame: TitleFrame;
  hidden: boolean;
  poly: readonly number[] | null;
  palette: number[] | null;
}

interface ViewportSlice { info: ViewportInfo | null; title: StreamTitle | null }

export type { PictureAlign, PictureSlice, StreamTitle, ViewportSlice };
