/* @layer renderer-components @kind component */
import { Field, Select, Stack } from '@drizztdourden08/tessera/primitives';
import { useT } from '@drizztdourden08/brock-react';
import { bottleOptions } from '../behavior/bottle-options';
import { useFieldSet } from '../../../behavior/useFieldSet';
import { itemFieldChange } from '../behavior/item-field-change';
import { valueOf } from '../behavior/value-of';
import { BOTTLE_FIELD_IDS } from '../ItemsTab.constants';
import type { FieldEditProps } from '../../../behavior/studio-tab.type';

/** What each of the four bottle slots holds. Giving the first bottle selects it through the linked writes. */
const BottleFields = (edit: FieldEditProps) => {
  const { block, readOnly } = edit;
  const t = useT();
  const set = useFieldSet(edit, itemFieldChange);

  return (
    <Stack gap="sm">
      {BOTTLE_FIELD_IDS.map((id, index) => {
        const held = valueOf(block, id);
        return (
          <Field key={id} label={t('views-cheats:bottle.popoverTitle', { n: index + 1 })}>
            <Select value={String(held)} options={bottleOptions(id, held)} disabled={readOnly} onChange={(next) => set(id, Number(next))} />
          </Field>
        );
      })}
    </Stack>
  );
};

export { BottleFields };
