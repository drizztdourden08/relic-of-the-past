/* @layer bridge-wasm @kind logic */
import { devTeleport } from '@rotp/game-core';
import { enterFile, withQuietHooks } from '../save-studio-build';
import type { BuilderCore } from '../save-studio-build';
import { buildSpritesFor } from './build-sprites-for';
import { reachTarget } from './reach-target';
import { readPreviewFrame } from './read-preview-frame';
import { showPreviewSprites } from './show-preview-sprites';
import type { PreviewFailure, PreviewRequest, PreviewResult, PreviewSession } from './sprite-preview.type';

const refused = (failure: PreviewFailure): PreviewResult => ({ ok: false, failure });

const openPreview = async (
  { module, stop }: BuilderCore, { romFile, target, packs, screen }: PreviewRequest,
): Promise<PreviewResult> => {
  const screens = screen === undefined ? target.screens : [screen];
  const sprites = await buildSpritesFor(romFile, packs);
  const entered = withQuietHooks(() => enterFile(module, 0));
  if (entered === 'empty-file' || entered === 'never-in-play') return refused(entered);
  if (entered) return refused('core-failed');

  const goThere = () => withQuietHooks(() => reachTarget({ module, target, screens }));
  const startAgain = () => (withQuietHooks(() => enterFile(module, 0)) === null ? goThere() : null);
  withQuietHooks(() => showPreviewSprites(module, sprites));
  const place = goThere();
  if (!place) return refused('place-refused');

  const session: PreviewSession = {
    place,
    startAgain,
    stop,
    step: (frames, buttons) => withQuietHooks(() => {
      devTeleport.runFrames(module, frames, buttons);
      return readPreviewFrame(module);
    }),
    showPacks: async (next) => {
      const built = await buildSpritesFor(romFile, next);
      withQuietHooks(() => showPreviewSprites(module, built));
    },
  };
  return { ok: true, session };
};

export { openPreview };
