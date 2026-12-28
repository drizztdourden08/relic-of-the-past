/* @layer renderer-lib @kind logic */
import { requireHostApi } from '@drizztdourden08/brock-react';
import { msg } from '@drizztdourden08/brock-core/i18n';
import { getSpriteTarget } from '@rotp/game-data';
import { LocalizedError } from '@app/storage/localized-error';
import type { StudioPack } from '@app/stores/sprite-studio-store';
import { sendToBxel } from './send-to-bxel';
import type { BxelSession } from './studio-bxel.type';

const openBxelSession = async (pack: StudioPack, targetId: string, romFile: string): Promise<BxelSession> => {
  const target = getSpriteTarget(targetId);
  const session = target ? await sendToBxel(pack, target, romFile) : null;
  if (!session) throw new LocalizedError(msg('sprite-packs:bxel.no-art'));
  const { success } = await requireHostApi().openInBxel(session.folder, session.link.fileName);
  if (!success) throw new LocalizedError(msg('sprite-packs:bxel.not-opened'));
  return session;
};

export { openBxelSession };
