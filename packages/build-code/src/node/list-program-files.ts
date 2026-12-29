/* @layer packages @kind logic */
import { join } from 'node:path';
import type { ListedFile, ProgramFolder } from './node.type';
import { INSTALLER_NOTES } from './node.constants';

const filesIn = async (program: ProgramFolder, folder: string): Promise<ListedFile[]> => {
  const { root, fs } = program;
  const entries = await fs.promises.readdir(join(root, folder), { withFileTypes: true });
  const lists = await Promise.all(entries.map(async (entry) => {
    const path = folder === '' ? entry.name : `${folder}/${entry.name}`;
    return entry.isDirectory() ? filesIn(program, path) : [{ path, isLink: entry.isSymbolicLink() }];
  }));
  return lists.flat();
};

const listProgramFiles = async (program: ProgramFolder): Promise<ListedFile[]> =>
  (await filesIn(program, '')).filter(({ path }) => !INSTALLER_NOTES.includes(path));

export { listProgramFiles };
