/* @layer renderer-components @kind logic */
import type { SoundChoice, SoundSettings } from '../StreamViews.type';

const soundChoiceOf = ({ sound, keepLocalSound }: SoundSettings): SoundChoice => {
  if (sound === 'computer') return 'computer';
  return keepLocalSound ? 'both' : 'stream';
};

export { soundChoiceOf };
