/* @layer renderer-lib @kind logic */
import { GAME_VIEW_RESIZED_EVENT } from '@app/hooks/live-aspect.constants';
import { getInputManager } from '@app/input/input-manager/get-input-manager';
import type { Watch } from '../stream-feed.type';

const watchGameEvents: Readonly<Record<'resize' | 'pause' | 'input' | 'profile', Watch>> = {
  profile: (listener) => getInputManager().onActiveProfileChange(() => listener()),
  resize: (listener) => {
    window.addEventListener(GAME_VIEW_RESIZED_EVENT, listener);
    return () => window.removeEventListener(GAME_VIEW_RESIZED_EVENT, listener);
  },
  pause: (listener) => getInputManager().onPauseChange(() => listener()),
  input: (listener) => {
    const stop = getInputManager().onInputState(() => listener());
    return () => {
      stop();
    };
  },
};

export { watchGameEvents };
