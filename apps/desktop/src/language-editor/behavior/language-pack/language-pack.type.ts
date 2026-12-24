/* @layer renderer-components @kind types */
import type { Profile } from '@drizztdourden08/brock-core';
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
  shown: SetNames;
  packed: PackedNames;
};

type LoadedPacks = { ids: string; packs: NamePack[] };

type PackSwitchState = 'idle' | 'busy' | 'failed';

type LanguagePackState = LayeredNames & {
  profiles: readonly Profile[];
  ids: readonly string[];
  choices: PackChoice[] | null;
  state: PackSwitchState;
  choose: (packId: string | null) => Promise<void>;
};

export type {
  LanguagePackParams,
  LanguagePackState,
  LayeredNames,
  LoadedPacks,
  PackChoice,
  PackSwitchState,
  PackedName,
  PackedNames,
};
