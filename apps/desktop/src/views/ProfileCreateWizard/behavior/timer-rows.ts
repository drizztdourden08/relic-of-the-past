/* @layer renderer-components @kind logic */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import type { FactsPanelFact } from '@drizztdourden08/tessera/composites';
import type { ProfileWizardValues } from '../ProfileCreateWizard.type';
import { penaltyLabel } from '../sub-components/TimerStep/TimerStep.constants';

const allowedText = (allowed: boolean, t: I18n['t']): string => (allowed ? t('wizards:profile.timer.allowed') : t('wizards:profile.timer.not-allowed'));

const timerRows = (values: ProfileWizardValues, t: I18n['t']): FactsPanelFact[] => {
  const { runTimer, runSaveStates, runLoadPenalty, runTurbo, runCheats } = values;
  if (!runTimer) return [{ label: t('wizards:profile.timer.rows.timer'), value: t('wizards:profile.timer.off') }];
  return [
    { label: t('wizards:profile.timer.rows.timer'), value: t('wizards:profile.timer.on') },
    { label: t('wizards:profile.timer.rows.states'), value: allowedText(runSaveStates, t) },
    { label: t('wizards:profile.timer.rows.penalty'), value: penaltyLabel(runSaveStates ? runLoadPenalty : 0, t) },
    { label: t('wizards:profile.timer.rows.turbo'), value: allowedText(runTurbo, t) },
    { label: t('wizards:profile.timer.rows.cheats'), value: allowedText(runCheats, t) },
  ];
};

export { timerRows };
