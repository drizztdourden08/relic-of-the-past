/* @layer renderer-app @kind types */
import type { RefObject } from 'react';
import type { PictureSlice } from '@rotp/stream-views';
import type { BufferSize } from '@app/views/GameLayer/GameLayer.type';
import type { EdgeGlowLoopParams } from '@app/views/GameLayer/behavior/useEdgeGlowLoop.type';
import type { HudRenderable, MenuSlide } from '@app/views/GameOverlay/GameOverlay.type';

interface PictureSize {
  width: number;
  height: number;
}

interface StreamOverlaysProps extends PictureSize {
  withHud: boolean;
}

interface StreamHudProps {
  hud: HudRenderable;
  slide: MenuSlide;
}

interface PictureFitParams {
  containerRef: RefObject<HTMLElement | null>;
  bufSize: BufferSize;
  picture: PictureSlice | undefined;
  isBeside: boolean;
  scale: number;
}

interface PictureEffectsParams extends Pick<EdgeGlowLoopParams, 'canvasRef' | 'status' | 'setBufSize'> {
  picture: PictureSlice | undefined;
}

type PictureEffects = Record<'fxCanvasRef' | 'shadowCanvasRef', RefObject<HTMLCanvasElement | null>>;

type PictureBuffer = PictureSlice['buffer'];

export type { PictureBuffer, PictureEffects, PictureEffectsParams, PictureFitParams, PictureSize, StreamHudProps, StreamOverlaysProps };
