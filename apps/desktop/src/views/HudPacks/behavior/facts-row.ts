/* @layer renderer-components @kind logic */
import type { HudPackMeta } from '@rotp/hub-contracts';
import { FACT_MARK, NEEDED_FACTS } from '../HudPacks.constants';
import type { ShipRow, ShipTools } from './ship-list.type';
import { FACTS_ROW } from './facts-row.constants';

const factsRow = (facts: Omit<HudPackMeta, 'id'>, { t, text }: Pick<ShipTools, 't' | 'text'>): ShipRow => {
  const empty = NEEDED_FACTS.filter(({ fact }) => facts[fact].trim() === '').map(({ label }) => text(label));
  const label = t('hud-editor:ship.point.facts');
  return empty.length === 0
    ? { id: FACTS_ROW, label, state: 'pass' }
    : { id: FACTS_ROW, label, state: 'fail', detail: t('hud-editor:ship.facts-missing', { fields: empty.join(FACT_MARK) }) };
};

export { factsRow };
