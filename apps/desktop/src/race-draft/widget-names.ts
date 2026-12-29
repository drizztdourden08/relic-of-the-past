/* @layer renderer-lib @kind logic */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import { CHEATS_WIDGET, RACE_WIDGETS } from '@rotp/features';

const nameOf = (id: string, t: I18n['t']): string => {
  switch (id) {
    case 'timer': return t('widgets:timer.label');
    case 'controls': return t('widgets:controls.label');
    case 'music': return t('widgets:music.label');
    case CHEATS_WIDGET: return t('widgets:cheats.label');
    case 'checks': return t('randomizer:widget.checks');
    case 'inventory': return t('randomizer:widget.inventory');
    default: return id;
  }
};

const widgetNames = (ids: readonly string[], t: I18n['t']): string[] => RACE_WIDGETS.filter((id) => ids.includes(id)).map((id) => nameOf(id, t));

export { widgetNames };
