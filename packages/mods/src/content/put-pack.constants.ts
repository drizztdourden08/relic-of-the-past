/* @layer packages @kind constants */
import { readNamePack, removeNamesPack, saveNamesPack } from '@rotp/languages';
import { alttpMsuConfig, installMsulPack, msu } from '@rotp/msu';
import { readSpritePack, removeSpritePack, saveSpritePack } from '@rotp/packs';
import type { ContentKind } from './mod-content.type';
import type { PackDropper, PackPutter } from './put-pack.type';

const PUT_PACK: Readonly<Record<ContentKind, PackPutter>> = {
  sprites: async (files, id, bytes) => {
    await saveSpritePack(files, id, await readSpritePack(bytes));
    return id;
  },
  names: async (files, id, bytes) => {
    const { pack, license } = await readNamePack(bytes);
    await saveNamesPack(files, { ...pack, id }, license);
    return id;
  },
  music: async (files, id, bytes) => (await installMsulPack(alttpMsuConfig, files, bytes, { desiredName: id })).pack,
};

const DROP_PACK: Readonly<Record<ContentKind, PackDropper>> = {
  sprites: removeSpritePack,
  names: removeNamesPack,
  music: (files, id) => msu.deletePack(alttpMsuConfig, files, id),
};

export { DROP_PACK, PUT_PACK };
