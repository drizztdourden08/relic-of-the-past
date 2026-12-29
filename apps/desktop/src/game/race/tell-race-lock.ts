/* @layer renderer-lib @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { toast } from '@drizztdourden08/tessera/composites';
import { textOf } from '@app/shell/text-bridge';
import { RACE_LOCK_TOAST } from './tell-race-lock.constants';

const tellRaceLock = (): void => {
  toast({ id: RACE_LOCK_TOAST, message: textOf(msg('race:lock.setting')), variant: 'warning' });
};

export { tellRaceLock };
