/* @layer renderer-lib @kind types */
import type { RaceSetup } from '@rotp/run-record';

type PackFields = Pick<Profile, 'language' | 'msuPack' | 'namePacks' | 'spritePacks'>;

type PackRules = Pick<RaceSetup, 'packs' | 'ownGroups'>;

export type { PackFields, PackRules };
