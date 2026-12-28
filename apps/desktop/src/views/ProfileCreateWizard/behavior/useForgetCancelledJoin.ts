/* @layer renderer-components @kind hook */
import { useEffect } from 'react';
import { useText } from '@drizztdourden08/brock-react';
import { JOIN_CANCELLED_MESSAGE } from '@app/randomizer/lobby/join-attempt';
import { STEP_IDS } from '../ProfileCreateWizard.constants';
import type { ProfileWizardApi } from '../ProfileCreateWizard.type';

const useForgetCancelledJoin = ({ current, errors, setError }: ProfileWizardApi): void => {
  const text = useText();
  const isStale = current.id !== STEP_IDS.review && errors[STEP_IDS.review] === text(JOIN_CANCELLED_MESSAGE);

  useEffect(() => {
    if (isStale) setError(STEP_IDS.review, null);
  }, [isStale, setError]);
};

export { useForgetCancelledJoin };
