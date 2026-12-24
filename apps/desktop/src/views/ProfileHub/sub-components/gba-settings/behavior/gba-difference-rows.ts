/* @layer renderer-components @kind logic */
import type { I18n, MessageKey } from '@drizztdourden08/brock-core/i18n';
import { GBA_DIFFERENCES } from '@rotp/features';
import type { GbaDifferenceRow } from '../gba-settings.type';

const gbaDifferenceRows = (t: I18n['t']): GbaDifferenceRow[] => GBA_DIFFERENCES.map((difference) => ({
  ...difference,
  label: t(`gba-differences:${difference.id}.label` as MessageKey),
  detail: t(`gba-differences:${difference.id}.detail` as MessageKey),
}));

export { gbaDifferenceRows };
