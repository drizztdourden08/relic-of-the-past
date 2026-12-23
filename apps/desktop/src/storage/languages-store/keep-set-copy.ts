/* @layer renderer-lib @kind logic */
import type { LanguageSet } from '@rotp/languages';
import { platformFiles } from '../platform-files';
import { keptCopyPath } from './kept-copy-path';
import type { KeptCopy } from './set-snapshots.type';

const keepSetCopy = async (set: LanguageSet, reason: string): Promise<void> => {
  const { dialogue, glossary, nameVariables, names, variables } = set;
  const copy: KeptCopy = {
    reason,
    date: new Date().toISOString(),
    parts: { dialogue, glossary, nameVariables, names, variables },
  };
  await platformFiles().writeText(keptCopyPath(set.id), JSON.stringify(copy));
};

export { keepSetCopy };
