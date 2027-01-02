/* @layer renderer-lib @kind hook */
import { useMemo } from 'react';
import { useText } from '@drizztdourden08/brock-react';
import { getCheck } from '@rotp/game-data';
import type { CheckId } from '@rotp/game-data';
import { stepsTowardChecks } from '@rotp/randomizer';
import { checkName } from '@app/game/record-text';
import { readTextIn } from '@app/shell/text-bridge';
import { trackerRequestOf } from './tracker-request-of';
import { NO_STEPS } from './use-tracker-data.constants';
import type { StoryStepsInputs } from './use-tracker-data.type';

const namesOf = (steps: readonly CheckId[]): string => steps.map((step) => checkName(getCheck(step))).join(' / ');

const useStorySteps = (inputs: StoryStepsInputs): ReadonlyMap<string, string> => {
  const { placement, feed, checks, assumed, hidesPlaces } = inputs;
  const text = useText();
  return useMemo(() => {
    if (placement === null || !feed || hidesPlaces) return NO_STEPS;
    const steps = stepsTowardChecks({ ...trackerRequestOf(placement, feed, assumed), checks });
    return new Map([...steps].map(([id, found]) => [id, readTextIn(text, () => namesOf(found))]));
  }, [placement, feed, checks, assumed, hidesPlaces, text]);
};

export { useStorySteps };
