/* @layer shared-types @kind types */
import type { ShadowCastingProject, ViewportInfo } from '@rotp/game-core';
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

interface ViewportSlice { info: ViewportInfo | null }

export type { PictureAlign, PictureSlice, ViewportSlice };
