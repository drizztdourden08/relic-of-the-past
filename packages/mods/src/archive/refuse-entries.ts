/* @layer packages @kind logic */
import type { ZipEntry } from '@rotp/hub-contracts';
import { ModReadError } from '../read/mod-read-error';
import { FILE_ENDINGS, FILE_NAME_RE, RMOD_LIMITS } from './rmod.constants';

const isAllowed = (name: string): boolean => FILE_ENDINGS.has(FILE_NAME_RE.exec(name)?.[1] ?? '') || /^(?:LICENSE|README)$/.test(name);

const refuseEntries = (entries: readonly ZipEntry[]): void => {
  const unpacked = entries.reduce((sum, { bytes }) => sum + bytes, 0);
  if (entries.length > RMOD_LIMITS.files || unpacked > RMOD_LIMITS.unpackedBytes) throw new ModReadError({ kind: 'too-large', detail: '' });
  const seen = new Set<string>();
  for (const { name } of entries) {
    const key = name.toLowerCase();
    if (!isAllowed(name) || seen.has(key)) throw new ModReadError({ kind: 'bad-file', detail: name.slice(0, 80) });
    seen.add(key);
  }
};

export { refuseEntries };
