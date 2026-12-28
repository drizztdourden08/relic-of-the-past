/* @layer bridge-wasm @kind logic */
import type { GameSettings } from '@rotp/features';

const spritePacksAllowed = (
  { spriteReplacement, vanillaSafe }: Partial<Pick<GameSettings, 'spriteReplacement' | 'vanillaSafe'>>,
): boolean => spriteReplacement === true && vanillaSafe !== true;

export { spritePacksAllowed };
