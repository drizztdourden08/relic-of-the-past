/* @layer renderer-lib @kind types */
import type { RaceAllow, RaceGroup, RaceSetup } from '@rotp/run-record';
import type { ProfileRandomizerConfig } from '@app/profiles/types';

type RaceStart = 'classic' | 'profile' | 'last';

interface RaceDraft {
  on: boolean;
  name: string;
  start: RaceStart;
  settings: RaceSetup['settings'];
  ownGroups: readonly RaceGroup[];
  widgets: readonly string[];
  allow: RaceAllow;
  hudLayout: string | null;
  namePacks: readonly string[];
  spritePacks: readonly string[];
}

type RaceRules = Omit<RaceDraft, 'on' | 'name' | 'start'>;

interface RacePlayFields {
  language: string;
  msuPack: string;
  palace: boolean;
}

interface RaceStartValue {
  rules: RaceRules;
  play: RacePlayFields;
}

interface RaceSetupSource extends RacePlayFields {
  romFile: string;
  randomizer: ProfileRandomizerConfig | undefined;
}

export type { RaceDraft, RacePlayFields, RaceRules, RaceSetupSource, RaceStart, RaceStartValue };
