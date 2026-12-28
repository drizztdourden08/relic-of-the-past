/* @layer renderer-app @kind types */
import type { RefObject } from 'react';
import type { PictureSlice } from '@rotp/stream-views';
import type { BufferSize } from '@app/views/GameLayer/GameLayer.type';

interface StreamOverlaysProps {
  width: number;
  height: number;
  withHud: boolean;
}

interface LocationBannerProps {
  text: string | null;
}

interface PictureFitParams {
  containerRef: RefObject<HTMLElement | null>;
  bufSize: BufferSize;
  picture: PictureSlice | undefined;
  scale: number;
}

export type { LocationBannerProps, PictureFitParams, StreamOverlaysProps };
