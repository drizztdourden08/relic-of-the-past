/* @layer renderer-components @kind types */
import type { Text } from '@drizztdourden08/brock-core/i18n';
import type { Clash, FoundMod, ModPack } from '@rotp/mods';
import type { ModsState } from '@app/stores/mods-store';

interface ListedMod {
  mod: FoundMod;
  place: number | null;
}

interface RowFacts {
  mod: FoundMod;
  on: readonly string[];
  clashes: readonly Clash[];
  state: ModsState;
  spritesShown: boolean;
  isSeed: boolean;
  text: (text: Text) => string;
}

interface RowNote {
  tone: 'info' | 'warning' | 'danger';
  text: string;
  asks?: boolean;
  swapWith?: string;
  showsSprites?: boolean;
  offers?: ModPack;
}

export type { ListedMod, RowFacts, RowNote };
