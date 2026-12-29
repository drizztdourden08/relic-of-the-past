/* @layer packages @kind logic */
import { sha256Hex } from '@rotp/run-record';
import type { ProgramFile } from '../build.type';

const buildHash = (files: readonly ProgramFile[]): string => {
  const sorted = [...files].sort((a, b) => (a.path < b.path ? -1 : 1));
  return sha256Hex(sorted.map(({ path, sha256 }) => `${sha256}  ${path}\n`).join(''));
};

export { buildHash };
