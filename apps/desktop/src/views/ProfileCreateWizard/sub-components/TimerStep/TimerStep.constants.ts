/* @layer renderer-components @kind constants */
import type { I18n } from '@drizztdourden08/brock-core/i18n';

const LOAD_PENALTY_CHOICES = [0, 5, 10, 15, 30, 60, 120, 300] as const;

const penaltyLabel = (seconds: number, t: I18n['t']): string =>
  (seconds === 0 ? t('wizards:profile.timer.no-penalty') : t('wizards:profile.timer.penalty-seconds', { seconds }));

const penaltyOptions = (t: I18n['t']): { value: string; label: string }[] =>
  LOAD_PENALTY_CHOICES.map((seconds) => ({ value: String(seconds), label: penaltyLabel(seconds, t) }));

export { LOAD_PENALTY_CHOICES, penaltyLabel, penaltyOptions };
