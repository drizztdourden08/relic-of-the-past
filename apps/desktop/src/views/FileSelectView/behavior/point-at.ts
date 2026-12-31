/* @layer renderer-hud @kind logic */
import { wasmFileSelectPoint, wasmFileSelectPointLetter, wasmFileSelectPress } from '@rotp/game-core';
import type { HudFilesEffect } from '@rotp/hud';

const pointAt = (effect: HudFilesEffect, presses: boolean, onNameKey: (key: string, presses: boolean) => void): void => {
  if (effect.do === 'name-key') {
    onNameKey(effect.key, presses);
    return;
  }
  const isThere = effect.do === 'letter' ? wasmFileSelectPointLetter(effect.row, effect.column) : wasmFileSelectPoint(effect.line);
  if (isThere && presses) wasmFileSelectPress();
};

export { pointAt };
