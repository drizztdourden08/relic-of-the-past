/* @layer renderer-lib @kind logic */
import type { SpriteTargetRecord } from '@rotp/game-data';
import { writeBxelSprite } from '@rotp/packs';
import { romTargetArt } from '@app/game/sprite-packs';
import { platformFiles } from '@app/storage/platform-files';
import type { StudioPack } from '@app/stores/sprite-studio-store';
import { BXEL_DIR } from '../sprite-pack-host.constants';
import { bxelSpriteOf } from './bxel-sprite-of';
import type { BxelSession } from './studio-bxel.type';

const sendToBxel = async (pack: StudioPack, target: SpriteTargetRecord, romFile: string): Promise<BxelSession | null> => {
  const before = pack.replacements.find((replacement) => replacement.target === target.id);
  const sprite = bxelSpriteOf(target, before, await romTargetArt(romFile, [target]));
  if (!sprite) return null;
  const { bytes, fileName, link } = await writeBxelSprite(sprite);
  const files = platformFiles();
  const folder = `${pack.id}-${target.id}`;
  const dir = `${BXEL_DIR}/${folder}`;
  await files.mkdir(dir);
  const old = await files.list(dir).catch(() => []);
  await Promise.all(old.filter((name) => name !== fileName).map((name) => files.remove(`${dir}/${name}`)));
  await files.writeBytes(`${dir}/${fileName}`, bytes);
  return { folder, packId: pack.id, target, link, sprite, before, touched: new Set(), returned: null };
};

export { sendToBxel };
