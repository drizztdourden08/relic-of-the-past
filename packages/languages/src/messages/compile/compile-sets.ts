/* @layer shared-game @kind logic */
import type { PackedLangEntry } from '@rotp/asset-extraction';
import type { SetBakeInput } from './compile.type';
import { compileSet } from './compile-set';
import { messageOf } from './message-of';
import { nameOptionsOf } from './name-options-of';
import { setFontOf } from './set-font-of';

const compileSets = (inputs: SetBakeInput[], onWarn: (message: string) => void): PackedLangEntry[] => {
  const packed: PackedLangEntry[] = [];

  for (const input of inputs) {
    try {
      const entry = compileSet(input.set, setFontOf(input), nameOptionsOf(input, onWarn));
      packed.push(input.code === undefined ? entry : { ...entry, code: input.code });
    } catch (err) {
      onWarn(`Language set "${input.code ?? input.set.id}" failed to compile and was skipped: ${messageOf(err)}`);
    }
  }

  return packed;
};

export { compileSets };
