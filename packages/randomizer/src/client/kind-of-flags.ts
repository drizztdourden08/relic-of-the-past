/* @layer bridge-wasm @kind logic */
import type { ToldKind } from '@rotp/game-data';
import { ITEM_FLAG } from './kind-of-flags.constants';

const kindOfFlags = (flags: number): ToldKind => {
  if ((flags & ITEM_FLAG.progression) !== 0) return 'important';
  return (flags & ITEM_FLAG.useful) === 0 ? 'other' : 'useful';
};

export { kindOfFlags };
