/* @layer renderer-app @kind logic */
import { isLeftOut, MODS_DIR } from '@rotp/mods';
import { platformFiles } from '@app/storage/platform-files';
import type { PickedMod } from './picked-mod.type';

const pathsIn = async (root: string, folder: string): Promise<string[]> => {
  const files = platformFiles();
  const names = await files.list(folder === '' ? root : `${root}/${folder}`);
  const paths = await Promise.all(names.map(async (name): Promise<string[]> => {
    const path = folder === '' ? name : `${folder}/${name}`;
    if (isLeftOut(path)) return [];
    const stat = await files.stat(`${root}/${path}`);
    return stat?.isDirectory === true ? pathsIn(root, path) : [path];
  }));
  return paths.flat();
};

const filesOfMod = async (id: string): Promise<PickedMod> => {
  const root = `${MODS_DIR}/${id}`;
  const read = await Promise.all((await pathsIn(root, '')).map(async (path) => [path, await platformFiles().readBytes(`${root}/${path}`)] as const));
  return { name: id, files: new Map(read.flatMap(([path, bytes]) => (bytes === null ? [] : [[path, bytes] as const]))) };
};

export { filesOfMod };
