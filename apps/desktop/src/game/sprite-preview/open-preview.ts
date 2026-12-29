/* @layer bridge-wasm @kind logic */
import { applyRoomPatches, devTeleport, statusSet } from '@rotp/game-core';
import { enterFile, withQuietHooks } from '../save-studio-build';
import type { BuilderCore } from '../save-studio-build';
import { buildSpritesFor } from './build-sprites-for';
import { centerFrame } from './center-frame';
import { FULL_HEALTH } from './equip-link.constants';
import { reachTarget } from './reach-target';
import { readPreviewFrame } from './read-preview-frame';
import { showPreviewSprites } from './show-preview-sprites';
import type { PreviewFailure, PreviewRequest, PreviewResult, PreviewSession } from './sprite-preview.type';

const refused = (failure: PreviewFailure): PreviewResult => ({ ok: false, failure });

const openPreview = async (
  { module, stop }: BuilderCore, { romFile, target, packs, screens }: PreviewRequest,
): Promise<PreviewResult> => {
  const sprites = await buildSpritesFor(romFile, packs);
  const entered = withQuietHooks(() => enterFile(module, 0));
  if (entered === 'empty-file' || entered === 'never-in-play') return refused(entered);
  if (entered) return refused('core-failed');

  const goThere = () => withQuietHooks(() => reachTarget({ module, target, screens }));
  withQuietHooks(() => showPreviewSprites(module, sprites));
  const place = goThere();
  if (!place) return refused('place-refused');

  const session: PreviewSession = {
    place,
    refusals: sprites.refusals,
    startAgain: () => (withQuietHooks(() => enterFile(module, 0)) === null ? goThere() : null),
    stop,
    step: (frames, buttons) => withQuietHooks(() => {
      statusSet(module, 'health', FULL_HEALTH, true);
      devTeleport.runFrames(module, frames, buttons);
      const frame = readPreviewFrame(module);
      return frame && centerFrame(frame);
    }),
    showPacks: async (next) => {
      const built = await buildSpritesFor(romFile, next);
      withQuietHooks(() => showPreviewSprites(module, built));
    },
    showPatches: (patches) => { withQuietHooks(() => applyRoomPatches(module, patches)); },
  };
  return { ok: true, session };
};

export { openPreview };
