/* @layer packages @kind types */
import type { createReadStream, promises } from 'node:fs';
import type { ProgramFile } from '../build.type';

interface ProgramFs {
  createReadStream: typeof createReadStream;
  promises: Pick<typeof promises, 'readdir' | 'readlink' | 'stat'>;
}

interface ProgramFolder {
  root: string;
  fs: ProgramFs;
}

interface ListedFile {
  path: string;
  isLink: boolean;
}

interface HashedProgram {
  hash: string;
  files: ProgramFile[];
}

export type { HashedProgram, ListedFile, ProgramFolder };
