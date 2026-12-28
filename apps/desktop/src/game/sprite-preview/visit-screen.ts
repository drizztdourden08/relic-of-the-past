/* @layer bridge-wasm @kind logic */
import { devTeleport, teleportTo } from '@rotp/game-core';
import type { ScreenId } from '@rotp/game-data';
import { enterQuarter } from './enter-quarter';
import { hiddenAreaOf } from './hidden-area-of';
import { SETTLE_FRAMES } from './sprite-preview.constants';
import type { PreviewPlace, PreviewReach } from './sprite-preview.type';
import { standByTarget } from './stand-by-target';

const visitScreen = ({ module, target }: PreviewPlace, screen: ScreenId): PreviewReach | null => {
  const hidden = target ? hiddenAreaOf(target) : undefined;
  if (!teleportTo(module, { screen: hidden ?? screen, reload: true }).ok) return null;
  devTeleport.runFrames(module, SETTLE_FRAMES);
  if (!target) return { screen, found: true };
  enterQuarter(module, target);
  return { screen, found: standByTarget(module, target) };
};

export { visitScreen };
