/* @layer renderer-app @kind logic */
import type { PictureSlice } from '@rotp/stream-views';
import { GAME_VIEW_RESIZED_EVENT } from '@app/hooks/live-aspect.constants';
import { BUFFER_OVERSAMPLE } from '@app/hooks/use-canvas-fit.constants';
import type { FrameShot } from '../../../stream.type';
import type { PictureBuffer } from '../GameRoute.type';

const bufferFor = ({ width, height }: FrameShot, buffer: PictureBuffer | undefined): PictureBuffer =>
  (buffer && buffer.width > 0 && buffer.width * height === buffer.height * width
    ? buffer
    : { width: width * BUFFER_OVERSAMPLE, height: height * BUFFER_OVERSAMPLE });

const createShotPainter = () => {
  const source = document.createElement('canvas');

  return (canvas: HTMLCanvasElement, shot: FrameShot, picture: PictureSlice | undefined): void => {
    const { width, height } = bufferFor(shot, picture?.buffer);
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
      window.dispatchEvent(new Event(GAME_VIEW_RESIZED_EVENT));
    }
    if (source.width !== shot.width) source.width = shot.width;
    if (source.height !== shot.height) source.height = shot.height;
    source.getContext('2d')?.putImageData(new ImageData(shot.pixels, shot.width, shot.height), 0, 0);
    const context = canvas.getContext('2d');
    if (!context) return;
    context.imageSmoothingEnabled = picture?.filtering === 'linear';
    context.drawImage(source, 0, 0, width, height);
  };
};

export { createShotPainter };
