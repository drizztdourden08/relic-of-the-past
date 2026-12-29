/* @layer renderer-lib @kind logic */
import { CLASSIC_RULES, extraDungeonOn, hostDrawnHud, hostSettingsFrom } from '@rotp/features';
import type { GameSettings } from '@rotp/features';
import type { RaceAllow } from '@rotp/run-record';
import type { RaceRules, RaceStartValue } from './race-draft.type';
import { startOfSetup } from './start-of-setup';

const allowOf = ({ runSaveStatesAllowed, runTurboAllowed, turboEnabled, runCheatsAllowed, cheatsEnabled, vanillaSafe }: GameSettings): RaceAllow => ({
  states: runSaveStatesAllowed,
  turbo: runTurboAllowed && turboEnabled,
  cheats: runCheatsAllowed && cheatsEnabled && !vanillaSafe,
  pause: false,
});

const packsOf = ({ namePacks = [], spritePacks = [] }: Profile, { vanillaSafe }: GameSettings): Pick<RaceRules, 'namePacks' | 'spritePacks'> =>
  (vanillaSafe ? { namePacks: [], spritePacks: [] } : { namePacks, spritePacks });

const startOfProfile = (profile: Profile, settings: GameSettings, layoutId: string | null): RaceStartValue => {
  const { race, language = '', msuPack = '' } = profile;
  if (race !== undefined) return startOfSetup(race);
  return {
    rules: {
      settings: hostSettingsFrom(settings),
      ownGroups: CLASSIC_RULES.ownGroups,
      widgets: CLASSIC_RULES.widgets,
      allow: allowOf(settings),
      hudLayout: hostDrawnHud(settings.hudStyle) ? layoutId : null,
      ...packsOf(profile, settings),
    },
    play: { language, msuPack: settings.vanillaSafe ? '' : msuPack, palace: extraDungeonOn(settings) },
  };
};

export { startOfProfile };
