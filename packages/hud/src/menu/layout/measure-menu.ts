/* @layer shared-hud @kind logic */
import { momentEntries } from '../entries';
import { slotName } from '../moment';
import { pageRootAt } from '../pages';
import type { MeasureContext } from '../../engine/engine.type';
import type { MenuMoment } from '../moment.type';
import type { HudMenuLayoutInput } from '../menu-view.type';

const measureMenu = (
  moment: MenuMoment, { words, filledSlots, controls }: HudMenuLayoutInput, speaking: MenuMoment = moment,
): MeasureContext => {
  const { scope, located, data } = moment;
  return {
    scope: scope.numbers,
    words,
    filledSlots,
    controls,
    sizes: new Map(),
    menu: {
      scope,
      cursor: {
        address: located?.address ?? null,
        list: located?.list ?? null,
        entry: located?.entry?.id ?? null,
        root: located?.node,
      },
      entriesOf: (list, level) => momentEntries(list, list.from === 'hints' ? speaking : moment, level),
      pageAt: (level) => pageRootAt(moment, level),
      slotName: (slot) => slotName(data, slot),
    },
  };
};

export { measureMenu };
