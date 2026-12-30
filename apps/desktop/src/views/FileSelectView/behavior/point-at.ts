/* @layer renderer-hud @kind logic */
import { wasmFileSelectPoint, wasmFileSelectPointLetter, wasmFileSelectPress } from '@rotp/game-core';
import type { HudFilesEffect } from '@rotp/hud';

const pointAt = (effect: HudFilesEffect, presses: boolean): void => {
  const isThere = effect.do === 'letter' ? wasmFileSelectPointLetter(effect.row, effect.column) : wasmFileSelectPoint(effect.line);
  if (isThere && presses) wasmFileSelectPress();
};

export { pointAt };
