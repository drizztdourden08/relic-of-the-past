/* @layer renderer-lib @kind hook */
import { useMemo } from 'react';
import { useText } from '@drizztdourden08/brock-react';
import { trickNamesLine, tricksAsked } from '@rotp/randomizer';
import { readTextIn } from '@app/shell/text-bridge';
import { trackerRequestOf } from './tracker-request-of';
import { NO_TRICKS } from './use-tracker-data.constants';
import type { AskedTricksInputs } from './use-tracker-data.type';

const useAskedTricks = (inputs: AskedTricksInputs): ReadonlyMap<string, string> => {
  const { placement, feed, checks, assumed } = inputs;
  const text = useText();
  return useMemo(() => {
    if (placement?.tricks === undefined || !feed) return NO_TRICKS;
    const asked = tricksAsked({ ...trackerRequestOf(placement, feed, assumed), checks });
    return new Map([...asked].map(([id, tricks]) => [id, readTextIn(text, () => trickNamesLine(tricks))]));
  }, [placement, feed, checks, assumed, text]);
};

export { useAskedTricks };
