/* @layer packages @kind logic */
import { createHash } from 'node:crypto';
import { basename, join } from 'node:path';
import type { ProgramFile } from '../build.type';
import { buildHash } from '../hash/build-hash';
import type { HashedProgram, ListedFile, ProgramFolder } from './node.type';
import { feedFile } from './feed-file';
import { listProgramFiles } from './list-program-files';

const hashFile = async (program: ProgramFolder, { path, isLink }: ListedFile): Promise<ProgramFile> => {
  const hash = createHash('sha256');
  if (isLink) hash.update(`link ${await program.fs.promises.readlink(join(program.root, path))}`);
  else await feedFile(hash, program, path);
  return { path: `${basename(program.root)}/${path}`, sha256: hash.digest('hex') };
};

const hashProgram = async (program: ProgramFolder): Promise<HashedProgram> => {
  const files: ProgramFile[] = [];
  for (const file of await listProgramFiles(program)) files.push(await hashFile(program, file));
  return { hash: buildHash(files), files };
};

export { hashProgram };
