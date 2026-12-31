/* @layer renderer-app @kind logic */
import { readActiveDialogue } from '@rotp/game-core';
import type { EmscriptenModule } from '@rotp/game-core';
import type { SaidLines } from '@rotp/mods';
import { JAPANESE_CODE, LANGUAGE, ROM_LANGUAGE, ROM_SET } from './said-lines-of.constants';

const languageOf = (set: string): string[] => (set === ROM_SET ? [ROM_LANGUAGE] : [...(LANGUAGE.exec(set) ?? [])]);

const saidLinesOf = (module: EmscriptenModule): SaidLines => {
  const dialogue = readActiveDialogue(module);
  if (dialogue === null) return { languages: [], inJapanese: false };
  return { languages: [...languageOf(dialogue.setId), ...languageOf(dialogue.code)], inJapanese: dialogue.code === JAPANESE_CODE };
};

export { saidLinesOf };
