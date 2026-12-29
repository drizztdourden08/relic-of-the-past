/* @layer renderer-lib @kind logic */
import type { RaceSetup } from '@rotp/run-record';
import { classicStart } from './classic-start';
import type { RaceDraft } from './race-draft.type';
import { startOfSetup } from './start-of-setup';

const freshRaceDraft = (copied: RaceSetup | null): RaceDraft => {
  const { rules } = copied === null ? classicStart() : startOfSetup(copied);
  return { on: copied !== null, name: copied?.name ?? '', start: copied === null ? 'classic' : 'last', ...rules };
};

export { freshRaceDraft };
