/* @layer renderer-lib @kind logic */
import { getPlatform } from '@drizztdourden08/brock-react';
import { readSpritePack, slugHudPackId, writeSpritePack } from '@rotp/packs';
import type { SpritePackContent } from '@rotp/packs';
import { RSPR_FILE } from './sprite-pack-host.constants';

const savePackFile = async (content: SpritePackContent): Promise<boolean> => {
  const bytes = await writeSpritePack(content);
  await readSpritePack(bytes);
  const name = `${slugHudPackId(content.manifest.name)}.${RSPR_FILE}`;
  const result = await getPlatform().filePicker.saveFile({ name, bytes, extensions: [RSPR_FILE] });
  if (result.error) throw new Error(result.error);
  return result.saved;
};

export { savePackFile };
