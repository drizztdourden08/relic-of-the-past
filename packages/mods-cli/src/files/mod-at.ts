/* @layer packages @kind logic */
import { readFile } from 'node:fs/promises';
import { ModReadError, joinPacks, unpack } from '@rotp/mods';
import type { ModFileMap, ModFinding } from '@rotp/mods';
import { isFolder } from './is-folder';
import { readFolder } from './read-folder';

const modAt = async (path: string): Promise<{ files: ModFileMap; findings: readonly ModFinding[] }> => {
  if (await isFolder(path)) return joinPacks(await readFolder(path));
  try {
    return { files: await unpack(new Uint8Array(await readFile(path))), findings: [] };
  } catch (error) {
    if (!(error instanceof ModReadError)) throw error;
    return { files: new Map(), findings: [{ level: 'error', file: '', problem: error.problem }] };
  }
};

export { modAt };
