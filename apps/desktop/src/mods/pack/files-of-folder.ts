/* @layer renderer-app @kind logic */
import { isLeftOut, RMOD_LIMITS } from '@rotp/mods';
import type { PickedMod } from './picked-mod.type';

const filesOfFolder = async (picked: readonly File[]): Promise<PickedMod | null> => {
  const all = picked.map((file) => ({ file, path: file.webkitRelativePath.split('/') }));
  const wanted = all.map(({ file, path }) => ({ file, name: path.slice(1).join('/') })).filter(({ name }) => name !== '' && !isLeftOut(name));
  const bytes = wanted.reduce((sum, { file }) => sum + file.size, 0);
  if (wanted.length > RMOD_LIMITS.files || bytes > RMOD_LIMITS.unpackedBytes) return null;
  const read = await Promise.all(wanted.map(async ({ file, name }): Promise<[string, Uint8Array]> => [name, new Uint8Array(await file.arrayBuffer())]));
  return { name: all[0]?.path[0] ?? '', files: new Map(read) };
};

export { filesOfFolder };
