/* @layer packages @kind logic */
import { createHash } from 'node:crypto';
import { join } from 'node:path';
import type { ProgramFile } from '../build.type';
import { buildHash } from '../hash/build-hash';
import type { HashedProgram, ListedFile, ProgramFolder } from './node.type';
import { listProgramFiles } from './list-program-files';
import { READ_BYTES } from './node.constants';

const hashFile = async ({ root, fs }: ProgramFolder, { path, isLink }: ListedFile): Promise<ProgramFile> => {
  const full = join(root, path);
  const hash = createHash('sha256');
  if (isLink) return { path, sha256: hash.update(`link ${await fs.promises.readlink(full)}`).digest('hex') };
  for await (const chunk of fs.createReadStream(full, { highWaterMark: READ_BYTES })) hash.update(chunk as Uint8Array);
  return { path, sha256: hash.digest('hex') };
};

const hashProgram = async (program: ProgramFolder): Promise<HashedProgram> => {
  const files: ProgramFile[] = [];
  for (const file of await listProgramFiles(program)) files.push(await hashFile(program, file));
  return { hash: buildHash(files), files };
};

export { hashProgram };
