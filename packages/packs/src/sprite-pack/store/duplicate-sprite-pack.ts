/* @layer shared-storage @kind logic */
import type { FileStore } from '@drizztdourden08/brock-core';
import type { BasedOn } from '@rotp/game-data';
import { SPRITE_PACK_TEXT_LIMITS } from '@rotp/hub-contracts';
import { SpritePackError } from '../problem/sprite-pack-error';
import { getSpritePack } from './get-sprite-pack';
import { pickFreeSpritePackId } from './pick-free-sprite-pack-id';
import { saveSpritePack } from './save-sprite-pack';
import { SPRITE_COPY_WORD } from './sprite-pack-store.constants';

const duplicateSpritePack = async (files: FileStore, sourceId: string, source: BasedOn): Promise<string> => {
  const found = await getSpritePack(files, sourceId);
  if (!found) throw new SpritePackError('missing', sourceId);
  const { manifest } = found.content;
  const id = await pickFreeSpritePackId(files, `${sourceId}-copy`);
  const name = `${manifest.name.slice(0, SPRITE_PACK_TEXT_LIMITS.short - SPRITE_COPY_WORD.length)}${SPRITE_COPY_WORD}`;
  await saveSpritePack(files, id, { ...found.content, manifest: { ...manifest, name, basedOn: manifest.basedOn ?? source } });
  return id;
};

export { duplicateSpritePack };
