/* @layer shared @kind types */
import type { ORIGINAL_QUIRK_KEYS } from '../original-quirks/original-quirk-keys.constants';

type TrickGroup = 'movement' | 'clips' | 'items' | 'bunny' | 'dungeons' | 'camera';

type TrickNeed =
  | 'any-item' | 'blue-potion' | 'bombs' | 'bombs-or-boots' | 'boomerang' | 'boomerang-or-hookshot' | 'boots'
  | 'cape' | 'fairy' | 'flippers' | 'ice-rod' | 'key' | 'medallion' | 'mire-big-key' | 'mirror' | 'mushroom'
  | 'no-pearl' | 'potion' | 'somaria' | 'sword';

type TrickSwitch = (typeof ORIGINAL_QUIRK_KEYS)[number] | 'oppositeDirections';

interface Trick {
  id: string;
  group: TrickGroup;
  needs: readonly TrickNeed[];
  removedBy: readonly string[];
  requires: TrickSwitch | null;
}

export type { Trick, TrickGroup, TrickNeed, TrickSwitch };
