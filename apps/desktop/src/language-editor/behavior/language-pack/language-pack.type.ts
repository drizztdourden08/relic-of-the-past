/* @layer renderer-components @kind types */
import type { LanguageSet, NamePack } from '@rotp/languages';
import type { SetNames } from '@rotp/design/packs';

type LanguagePackParams = {
  set: LanguageSet | null;
  names: SetNames;
};

type PackChoice = { id: string; title: string; covers: boolean };

type PackedName = { text: string; title: string };

type PackedNames = ReadonlyMap<string, PackedName>;

type LayeredNames = {
  names: SetNames;
  shown: SetNames; // what the game writes: the applied packs over the names of the set
  packed: PackedNames;
};

type LoadedPacks = { ids: string; packs: NamePack[] };

type PackSwitchState = 'idle' | 'busy' | 'failed';

export type { LanguagePackParams, LayeredNames, LoadedPacks, PackChoice, PackSwitchState, PackedName, PackedNames };
