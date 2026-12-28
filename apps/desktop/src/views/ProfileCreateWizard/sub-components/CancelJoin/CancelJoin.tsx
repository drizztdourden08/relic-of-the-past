/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Button } from '@drizztdourden08/tessera/primitives';
import { joinAttempt } from '@app/randomizer/lobby/join-attempt';

const CancelJoin = () => {
  const t = useT();
  return <Button variant="secondary" onClick={joinAttempt.cancel}>{t('wizards:profile.buttons.cancel-join')}</Button>;
};

export { CancelJoin };
