/* @layer renderer-stores @kind logic */
import type { GameUIState } from '@rotp/game-data';
import type { MagicBefore } from './game-ui-store.type';
import { MAGIC_ITEMS, MOST_LAMP_MAGIC } from './magic-known.constants';

const magicKnown = (
  { magicKnown: wasKnown, hud: before }: MagicBefore, { mode, hud, inventory }: Pick<GameUIState, 'hud' | 'inventory' | 'mode'>,
): boolean => {
  if (mode === 'title') return false;
  if (hud.magicPower > 0 || hud.halfMagic || MAGIC_ITEMS.some((item) => (inventory.items[item] ?? 0) > 0)) return true;
  return wasKnown && before.magicPower <= MOST_LAMP_MAGIC;
};

export { magicKnown };
