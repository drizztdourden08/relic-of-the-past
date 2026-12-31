/* @layer renderer-app @kind logic */
import type { ModFileMap } from '@rotp/mods';
import { MANIFEST_FILE } from './written-about.constants';
import type { WrittenAbout } from './written-about.type';

const textOf = (value: unknown): string => (typeof value === 'string' ? value : '');

const writtenAbout = (files: ModFileMap): WrittenAbout => {
  try {
    const read = JSON.parse(new TextDecoder().decode(files.get(MANIFEST_FILE))) as Partial<Record<keyof WrittenAbout, unknown>>;
    return { name: textOf(read.name), version: textOf(read.version), changes: textOf(read.changes), picture: textOf(read.picture) };
  } catch {
    return { name: '', version: '', changes: '', picture: '' };
  }
};

export { writtenAbout };
