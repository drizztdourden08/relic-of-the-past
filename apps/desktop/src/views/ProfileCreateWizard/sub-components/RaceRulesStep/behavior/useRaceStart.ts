/* @layer renderer-components @kind hook */
import { useCallback } from 'react';
import { useProfilesStore, useSettings } from '@drizztdourden08/brock-react';
import { classicStart, lastRaceOf, startOfProfile, startOfSetup } from '@app/race-draft';
import type { RaceStart, RaceStartValue } from '@app/race-draft';
import type { AppSettings } from '@app/settings.type';
import { useHudLayoutStore } from '@app/stores/hud-layout-store';
import type { RaceRulesStepProps } from '../RaceRulesStep.type';

const useRaceStart = ({ values, update }: RaceRulesStepProps) => {
  const { settings } = useSettings<AppSettings>();
  const active = useProfilesStore((s) => s.active);
  const lastRace = useProfilesStore((s) => lastRaceOf(s.profiles));

  const startFrom = useCallback((start: RaceStart): void => {
    const picked = (): RaceStartValue => {
      if (start === 'last' && lastRace !== null) return startOfSetup(lastRace);
      if (start === 'profile' && active !== null) return startOfProfile(active, settings, useHudLayoutStore.getState().layoutId);
      return { ...classicStart(), play: { language: values.language, msuPack: '' } };
    };
    const { rules, play } = picked();
    update({ ...play, race: { ...values.race, start, ...rules } });
  }, [active, lastRace, settings, update, values.language, values.race]);

  return { startFrom, hasProfile: active !== null, hasLast: lastRace !== null };
};

export { useRaceStart };
