/* @layer packages @kind types */
import type { promises } from 'node:fs';
import type { BuildRange } from '@drizztdourden08/archipelia-lobby-protocol';
import type { ProgramFile } from '../build.type';

interface ProgramFs {
  promises: Pick<typeof promises, 'open' | 'readdir' | 'readlink' | 'stat'>;
}

interface ProgramFolder {
  root: string;
  fs: ProgramFs;
}

interface ListedFile {
  path: string;
  isLink: boolean;
}

interface RangesQuestion {
  id: string;
  nonce: string;
  ranges: BuildRange[];
}

type ReadRange = (range: BuildRange) => Promise<Uint8Array>;

interface HashedProgram {
  hash: string;
  files: ProgramFile[];
}

export type { HashedProgram, ListedFile, ProgramFolder, RangesQuestion, ReadRange };
