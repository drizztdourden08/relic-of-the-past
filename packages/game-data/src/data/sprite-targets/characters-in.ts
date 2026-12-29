/* @layer shared-game @kind logic */
import { characterTarget } from './character-target';
import type { CharacterTargetSpec } from './character-target';
import type { SpriteTargetRecord } from './types';

const charactersIn = (files: Record<string, unknown>): SpriteTargetRecord[] =>
  Object.values(files)
    .flatMap((file) => Object.values(file as Record<string, CharacterTargetSpec>))
    .map(characterTarget);

export { charactersIn };
