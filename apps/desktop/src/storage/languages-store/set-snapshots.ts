/* @layer renderer-lib @kind logic */
import type { LanguageSet } from '@rotp/languages';
import { setDir } from '@rotp/languages';
import { platformFiles } from '../platform-files';
import type { KeptCopy } from './set-snapshots.type';

const KEPT_COPY_FILE = 'kept-copy.json';

const keptCopyPath = (id: string): string => `${setDir(id)}/${KEPT_COPY_FILE}`;

const isKeptCopy = (value: unknown): value is KeptCopy => {
  if (typeof value !== 'object' || value === null) return false;
  const { parts } = value as { parts?: { dialogue?: unknown } };
  return typeof parts === 'object' && parts !== null && Array.isArray(parts.dialogue);
};

const keepSetCopy = async (set: LanguageSet, reason: string): Promise<void> => {
  const { dialogue, glossary, nameVariables, names, variables } = set;
  const copy: KeptCopy = {
    reason,
    date: new Date().toISOString(),
    parts: { dialogue, glossary, nameVariables, names, variables },
  };
  await platformFiles().writeText(keptCopyPath(set.id), JSON.stringify(copy));
};

const readSetCopy = async (id: string): Promise<KeptCopy | null> => {
  const raw = await platformFiles().readText(keptCopyPath(id));
  if (raw === null) return null;
  try {
    const parsed: unknown = JSON.parse(raw);
    return isKeptCopy(parsed) ? parsed : null;
  } catch {
    return null;
  }
};

export { keepSetCopy, readSetCopy };
