/* @layer renderer-lib @kind logic */
import { readBxelSprite } from '@rotp/packs';
import type { BxelTaken } from '@rotp/packs';
import { platformFiles } from '@app/storage/platform-files';
import { BXEL_DIR } from '../sprite-pack-host.constants';
import type { BxelSession } from './studio-bxel.type';

const takeFromBxel = async ({ folder, link, sprite }: BxelSession, fileName: string): Promise<BxelTaken | null> => {
  const bytes = await platformFiles().readBytes(`${BXEL_DIR}/${folder}/${fileName}`);
  return bytes ? readBxelSprite(bytes, { ...link, fileName }, sprite) : null;
};

export { takeFromBxel };
