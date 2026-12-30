/* @layer shared @kind types */
import type { ORIGINAL_QUIRK_KEYS } from '../original-quirks/original-quirk-keys.constants';

type TrickGroup = 'movement' | 'clips' | 'items' | 'bunny' | 'dungeons' | 'camera' | 'bosses' | 'oddities';

type TrickNeed =
  | 'any-item' | 'bees' | 'blue-potion' | 'bombs' | 'bombs-or-boots' | 'boomerang' | 'boomerang-or-hookshot'
  | 'boots' | 'cape' | 'ether' | 'fairy' | 'fire-rod' | 'flippers' | 'flute' | 'hammer' | 'hookshot' | 'ice-rod'
  | 'key' | 'lamp-or-fire-rod' | 'medallion' | 'mire-big-key' | 'mirror' | 'mushroom' | 'no-pearl' | 'potion'
  | 'red-shield' | 'rod' | 'somaria' | 'super-bomb' | 'sword';

type TrickSwitch = (typeof ORIGINAL_QUIRK_KEYS)[number] | 'oppositeDirections';

interface Trick {
  id: string;
  group: TrickGroup;
  needs: readonly TrickNeed[];
  removedBy: readonly string[];
  requires: TrickSwitch | null;
}

export type { Trick, TrickGroup, TrickNeed, TrickSwitch };
