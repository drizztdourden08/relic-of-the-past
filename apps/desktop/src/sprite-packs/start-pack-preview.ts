/* @layer renderer-lib @kind logic */
import { startSpritePreview } from '@app/game/sprite-preview';
import { draftContent } from './draft-content';
import { inTurn } from './in-turn';
import type { PackPreviewRequest, PackPreviewResult } from './sprite-pack-host.type';

const startPackPreview = async ({ pack, ...request }: PackPreviewRequest): Promise<PackPreviewResult> => {
  const shown = { packId: pack.id, content: await inTurn(() => draftContent(pack, request.romFile)) };
  const started = await startSpritePreview({ ...request, packs: [shown] });
  if (!started.ok) return { ok: false, failure: started.failure };
  const { place, refusals, step, startAgain, stop, showPacks } = started.session;
  return { ok: true, session: { place, refusals, step, startAgain, stop, showPack: (on) => showPacks(on ? [shown] : []) } };
};

export { startPackPreview };
