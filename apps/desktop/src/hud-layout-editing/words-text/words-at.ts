/* @layer renderer-components @kind logic */
import { valueAt } from '../layout-roots/value-at';
import { isWords } from './is-words';
import type { HudWords } from '@rotp/hud';
import type { RootPath } from '../layout-roots';

const wordsAt = (source: unknown, path: RootPath, say: (words: HudWords) => string): string => {
  const words = valueAt(source, path);
  return isWords(words) ? say(words) : '';
};

export { wordsAt };
