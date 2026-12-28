/* @layer renderer-components @kind logic */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import type { ProfileWizardValues } from '../ProfileCreateWizard.type';

const timerSummary = ({ runTimer }: ProfileWizardValues, t: I18n['t']): string =>
  (runTimer ? t('wizards:profile.timer.on') : t('wizards:profile.timer.off'));

export { timerSummary };
