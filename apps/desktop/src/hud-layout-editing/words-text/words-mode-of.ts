/* @layer renderer-components @kind logic */
import type { HudWords } from '@rotp/hud';
import type { WordsMode } from './words-text.type';

const wordsModeOf = (words: HudWords): WordsMode => {
  if (typeof words === 'string') return 'one';
  return 'key' in words ? 'key' : 'each';
};

export { wordsModeOf };
