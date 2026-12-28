/* @layer renderer-app @kind logic */
import { onSaveSwap } from '@app/game/randomizer-client/file-in-play';
import { forgetTakenAhead } from './taken-ahead';

const rotpApOnSwap = (listener: () => void): (() => void) => onSaveSwap(() => {
  forgetTakenAhead();
  listener();
});

export { rotpApOnSwap };
