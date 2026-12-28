/* @layer renderer-components @kind logic */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import { joinAttempt } from '@app/randomizer/lobby/join-attempt';
import type { ProfileWizardApi } from '../ProfileCreateWizard.type';
import { busyHintOf } from './busy-hint-of';

const whileJoining = (wizard: ProfileWizardApi, joining: number | null, t: I18n['t']): ProfileWizardApi => {
  if (joining === null || !wizard.busy) return wizard;
  const hint = busyHintOf(joining, t);
  const goBack = (): void => {
    joinAttempt.cancel();
    wizard.goBack();
  };
  return { ...wizard, busy: false, hint, invalid: hint, goBack };
};

export { whileJoining };
