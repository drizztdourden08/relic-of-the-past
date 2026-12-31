/* @layer packages @kind constants */
import { languages, readNamePack, removeNamesPack, saveNamesPack } from '@rotp/languages';
import { alttpMsuConfig, installMsulPack, msu } from '@rotp/msu';
import { library, readHudPack, readSpritePack, removeHudPack, removeSpritePack, saveHudPack, saveSpritePack } from '@rotp/packs';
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
  hud: async (files, id, bytes) => {
    await saveHudPack(files, id, await readHudPack(bytes));
    return id;
  },
  language: async (files, id, bytes) => (await languages.importRlang(files, bytes, { desiredId: id })).id,
  character: async (files, id, bytes) => {
    const name = `${id}.rsp`;
    await library.writeLinkSprite(files, name, bytes);
    return name;
  },
};

const DROP_PACK: Readonly<Record<ContentKind, PackDropper>> = {
  sprites: removeSpritePack,
  names: removeNamesPack,
  music: (files, id) => msu.deletePack(alttpMsuConfig, files, id),
  hud: removeHudPack,
  language: (files, id) => languages.remove(files, id),
  character: (files, id) => library.deleteLinkSprite(files, id),
};

export { DROP_PACK, PUT_PACK };
