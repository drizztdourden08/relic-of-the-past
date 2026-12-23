/* @layer renderer-components @kind logic */
import { fieldById } from '@rotp/game-core';
import type { SlotSpec } from '@app/compounds/InventoryEditor';
import { dynamicText } from '../../../behavior/dynamic-text';
import { valueName } from '../../../behavior/value-name';
import { BOMBS_SLOT, BOTTLE_FIELD_IDS, BOTTLE_TITLE_KEY, NONE_KEY } from '../ItemsTab.constants';
import type { MenuTier } from '../ItemsTab.type';

const bottleTiers = (bottles: readonly number[]): MenuTier[] => [
  { value: 0, label: dynamicText(NONE_KEY), held: false },
  ...BOTTLE_FIELD_IDS.map((id, index): MenuTier => {
    const field = fieldById(id);
    const content = bottles[index] ?? 0;
    const contents = field === null ? String(content) : valueName(field, content);
    return { value: index + 1, label: dynamicText(BOTTLE_TITLE_KEY, { n: index + 1, contents }), held: false, disabled: content === 0 };
  }),
];

/** The rows of a slot's list. The bottle cell picks which held bottle is selected; the bomb cell keeps its count. */
const menuTiers = (spec: SlotSpec, current: number, bottles: readonly number[]): MenuTier[] => {
  const counted = spec.slot === BOMBS_SLOT && current > 0;
  const rows = spec.kind === 'bottle' ? bottleTiers(bottles) : spec.tiers.map(({ value, label }): MenuTier => ({
    value: counted && value > 0 ? current : value, label, held: false,
  }));
  return rows.map((row) => ({ ...row, held: row.value === current }));
};

export { menuTiers };
