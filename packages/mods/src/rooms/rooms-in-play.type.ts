/* @layer packages @kind types */
import type { FoundMod } from '../read/read-mod.type';

interface RoomsInPlayInput {
  mods: readonly Pick<FoundMod, 'id' | 'rooms'>[];
  taken: Readonly<Record<string, number>>;
  isSeed: boolean;
  people?: Readonly<Record<string, Readonly<Record<string, number>>>>;
}

export type { RoomsInPlayInput };
