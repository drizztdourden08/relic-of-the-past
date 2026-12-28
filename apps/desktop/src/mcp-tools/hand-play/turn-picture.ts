/* @layer renderer-app @kind logic */
import { requireHostApi } from '@drizztdourden08/brock-react';
import { viewOrigin, wasmGetViewportInfo } from '@rotp/game-core';
import { waitFrames } from '@app/boot/screenshot-frames/wait-frames';
import { PAINT_FRAMES, PICTURE_SCALE, PICTURE_SELECTOR } from './play-turn.constants';
import type { TurnPicture } from './play-turn.type';

const takeTurnPicture = async (name: string): Promise<TurnPicture> => {
  await waitFrames(PAINT_FRAMES);
  const canvas = document.querySelector(PICTURE_SELECTOR);
  const view = wasmGetViewportInfo();
  if (!canvas || !view) return { error: 'the game picture is not on screen' };
  const { x, y, width, height } = canvas.getBoundingClientRect();
  const size: [number, number] = [view.snesWidth * PICTURE_SCALE, view.snesHeight * PICTURE_SCALE];
  try {
    const { data, path } = await requireHostApi().capturePlayView({
      name, rect: { x, y, width, height }, viewportWidth: window.innerWidth, width: size[0], height: size[1],
    });
    const { viewLeft, viewTop } = viewOrigin(view);
    return { image: data, path, origin: [viewLeft, viewTop], scale: PICTURE_SCALE, size };
  } catch (error) {
    return { error: error instanceof Error ? error.message : String(error) };
  }
};

export { takeTurnPicture };
