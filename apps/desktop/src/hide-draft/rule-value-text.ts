/* @layer renderer-app @kind logic */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import type { RuleChoice } from './hide-draft.type';

const MINUTE = 60;

const timeText = (seconds: number, t: I18n['t']): string => (
  seconds % MINUTE === 0 ? t('hide-and-seek:value.minutes', { count: seconds / MINUTE }) : t('hide-and-seek:value.seconds', { count: seconds })
);

const ruleValueText = ({ id, isTime, isPlain }: RuleChoice, value: string, t: I18n['t']): string => {
  if (isPlain) return value;
  if (isTime && value !== 'none') return timeText(Number(value), t);
  const [kind = value, number] = value.split('-');
  const isCounted = id === 'found' || id === 'rounds';
  if (isCounted && number !== undefined) return t(`hide-and-seek:rule.${id}.${kind}`, { count: Number(number) });
  if (id === 'rounds' && value !== 'everybody') return t('hide-and-seek:rule.rounds.count', { count: Number(value) });
  if (id === 'last-size' && value !== 'whole') return value;
  return t(`hide-and-seek:rule.${id}.${value}`);
};

export { ruleValueText };
