/* @layer renderer-widgets @kind logic */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import type { OwnPlace } from '@rotp/race-lobby';

const gapText = ({ name, checks }: NonNullable<OwnPlace['gap']>, t: I18n['t']): string => {
  if (checks === 0) return t('race-lobby:place.level', { name });
  return checks > 0 ? t('race-lobby:place.ahead', { name, count: checks }) : t('race-lobby:place.behind', { name, count: -checks });
};

export { gapText };
