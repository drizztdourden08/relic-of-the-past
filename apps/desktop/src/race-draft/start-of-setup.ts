/* @layer renderer-lib @kind logic */
import type { RaceGroup, RaceSetup } from '@rotp/run-record';
import { CLASSIC_SETTINGS, trickLocksOf } from '@rotp/features';
import { tricksOf } from '@rotp/randomizer';
import { frozenSettingsOf } from '@app/randomizer/options/frozen-settings-of';
import type { RaceStartValue } from './race-draft.type';

const withoutFrozen = ({ settings, options }: RaceSetup): RaceSetup['settings'] => {
  const frozen = Object.keys(frozenSettingsOf(options ?? {}))
    .filter((key): key is keyof typeof CLASSIC_SETTINGS => key in CLASSIC_SETTINGS);
  const held = trickLocksOf(tricksOf(options ?? {}) ?? []).off;
  const toggles = Object.entries(settings.bugFixToggles ?? {}).filter(([id]) => !held.includes(id));
  return {
    ...settings,
    ...Object.fromEntries(frozen.map((key) => [key, CLASSIC_SETTINGS[key]])),
    ...(held.length === 0 ? {} : { bugFixToggles: Object.fromEntries(toggles) }),
  };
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
