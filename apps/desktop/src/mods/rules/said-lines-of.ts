/* @layer renderer-app @kind logic */
import { readActiveDialogue } from '@rotp/game-core';
import type { EmscriptenModule } from '@rotp/game-core';
import type { SaidLines } from '@rotp/mods';

const LANGUAGE = /^[a-z]{2}(?=-|$)/;

const languageOf = (set: string): string[] => (set === 'us' ? ['en'] : [...(LANGUAGE.exec(set) ?? [])]);

const saidLinesOf = (module: EmscriptenModule): SaidLines => {
  const dialogue = readActiveDialogue(module);
  if (dialogue === null) return { languages: [], inJapanese: false };
  return { languages: [...languageOf(dialogue.setId), ...languageOf(dialogue.code)], inJapanese: dialogue.code === 'ja' };
};

export { saidLinesOf };
