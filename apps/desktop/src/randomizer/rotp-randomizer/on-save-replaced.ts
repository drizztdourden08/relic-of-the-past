/* @layer renderer-app @kind logic */
import { onFileEntered } from '@app/game/randomizer-client/file-in-play';
import { onStateLoaded } from './on-state-loaded';
import { pollSync } from './poll-sync';

const onSaveReplaced = (listener: () => void): (() => void) => {
  const offLoaded = onStateLoaded(listener);
  const offEntered = onFileEntered(() => {
    pollSync.rebaselinePending = true;
    listener();
  });
  return () => {
    offLoaded();
    offEntered();
  };
};

export { onSaveReplaced };
