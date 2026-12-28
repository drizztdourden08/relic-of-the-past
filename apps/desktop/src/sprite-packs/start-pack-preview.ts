/* @layer renderer-lib @kind logic */
import { startSpritePreview } from '@app/game/sprite-preview';
import { readSpritePacks } from '@app/storage/sprite-packs-store';
import { inTurn } from './in-turn';
import type { PackPreviewRequest, PackPreviewResult } from './sprite-pack-host.type';

const startPackPreview = async ({ packIds, ...request }: PackPreviewRequest): Promise<PackPreviewResult> => {
  const packs = await inTurn(() => readSpritePacks(packIds));
  const started = await startSpritePreview({ ...request, packs });
  if (!started.ok) return started;
  const { session } = started;
  const showPacks = async (next: readonly string[]) => session.showPacks(await inTurn(() => readSpritePacks(next)));
  return { ok: true, session: { ...session, showPacks } };
};

export { startPackPreview };
