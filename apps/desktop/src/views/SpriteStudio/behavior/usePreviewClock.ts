/* @layer renderer-hooks @kind logic */
import { useEffect } from 'react';
import type { RgbaImage } from '@drizztdourden08/tessera/primitives';
import type { PackPreviewSession } from '../SpriteStudio.type';
import { GAME_FRAME_MS, PREVIEW_CATCH_UP_FRAMES } from '../SpriteStudio.constants';

const usePreviewClock = (session: PackPreviewSession | null, onFrame: (frame: RgbaImage) => void): void => {
  useEffect(() => {
    if (!session) return undefined;
    let last = performance.now();
    let asked = 0;
    const draw = (now: number): void => {
      const due = Math.floor((now - last) / GAME_FRAME_MS);
      if (due > 0) {
        last = due > PREVIEW_CATCH_UP_FRAMES ? now : last + due * GAME_FRAME_MS;
        const frame = session.step(Math.min(due, PREVIEW_CATCH_UP_FRAMES));
        if (frame) onFrame(frame);
      }
      asked = requestAnimationFrame(draw);
    };
    asked = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(asked);
  }, [onFrame, session]);
};

export { usePreviewClock };
