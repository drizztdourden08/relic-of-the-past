/* @layer bridge-wasm @kind logic */
import { useGameUIStore } from '../../../stores/game-ui-store';
import { isFileInPlay } from './is-file-in-play';

const onFileEntered = (listener: () => void): (() => void) => {
  let inPlay = isFileInPlay();
  return useGameUIStore.subscribe(() => {
    const next = isFileInPlay();
    const entered = next && !inPlay;
    inPlay = next;
    if (entered) listener();
  });
};

export { onFileEntered };
