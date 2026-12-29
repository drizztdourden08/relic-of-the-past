/* @layer renderer-lib @kind logic */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import type { RaceItems } from '@rotp/run-record';

const itemsText = (items: RaceItems, t: I18n['t']): string => {
  if (items === 'archipelago') return 'Archipelago';
  return items === 'original' ? t('race:items.original') : t('race:items.randomizer-hidden');
};

export { itemsText };
