/* @layer renderer-lib @kind logic */
import type { RaceGroup, RaceSetup } from '@rotp/run-record';
import { CLASSIC_SETTINGS } from '@rotp/features';
import { frozenSettingsOf } from '@app/randomizer/options/frozen-settings-of';
import type { RaceStartValue } from './race-draft.type';

const withoutFrozen = ({ settings, options }: RaceSetup): RaceSetup['settings'] => {
  const frozen = Object.keys(frozenSettingsOf(options ?? {})) as (keyof typeof CLASSIC_SETTINGS)[];
  return { ...settings, ...Object.fromEntries(frozen.map((key) => [key, CLASSIC_SETTINGS[key]])) };
};

const startOfSetup = (setup: RaceSetup): RaceStartValue => {
  const { ownGroups, widgets, allow, packs, settings } = setup;
  const idsOf = (kind: RaceGroup): string[] => packs.filter((pack) => pack.kind === kind).map(({ id }) => id);
  return {
    rules: { settings: withoutFrozen(setup), ownGroups, widgets, allow, hudLayout: idsOf('hud')[0] ?? null, namePacks: idsOf('names'), spritePacks: idsOf('sprite') },
    play: { language: idsOf('language')[0] ?? '', msuPack: idsOf('music')[0] ?? '', palace: settings.extraDungeon === true },
  };
};

export { startOfSetup };
