/* @layer renderer-app @kind logic */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import { SWORD_TIERS } from '@rotp/features';
import { gbaTextKey } from './gba-text-key';

const formatSwordTiers = (value: unknown, t: I18n['t']): string => {
  const ticked = SWORD_TIERS.filter((tier) => Array.isArray(value) && value.includes(tier));
  return ticked.length === 0 ? t('gba:choice.off') : ticked.map((tier) => t(gbaTextKey(`tier.${tier}`))).join(', ');
};

export { formatSwordTiers };
