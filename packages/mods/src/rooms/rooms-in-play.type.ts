/* @layer packages @kind types */
import type { FoundMod } from '../read/read-mod.type';

type NumbersOfMods = Readonly<Record<string, Readonly<Record<string, number>>>>;

interface RoomsInPlayInput {
  mods: readonly Pick<FoundMod, 'id' | 'rooms'>[];
  taken: Readonly<Record<string, number>>;
  isSeed: boolean;
  people?: NumbersOfMods;
  items?: NumbersOfMods;
}

export type { NumbersOfMods, RoomsInPlayInput };
