/* @layer bridge-wasm @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { toast } from '@drizztdourden08/tessera/composites';
import { textOf } from '@app/shell/text-bridge';
import { SEED_REFUSED_TOAST_ID } from './seed-refusals.constants';

const tellSeedNotArmed = (): void => {
  toast({ id: SEED_REFUSED_TOAST_ID, message: textOf(msg('views-game-session:seedRefused.whole')), variant: 'danger', duration: 0 });
};

export { tellSeedNotArmed };
