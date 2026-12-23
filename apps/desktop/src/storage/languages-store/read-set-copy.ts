/* @layer renderer-lib @kind logic */
import { platformFiles } from '../platform-files';
import { keptCopyPath } from './kept-copy-path';
import type { KeptCopy } from './set-snapshots.type';

const isKeptCopy = (value: unknown): value is KeptCopy => {
  if (typeof value !== 'object' || value === null) return false;
  const { parts } = value as { parts?: { dialogue?: unknown } | null };
  return typeof parts === 'object' && parts !== null && Array.isArray(parts.dialogue);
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

export { readSetCopy };
