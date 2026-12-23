/* @layer renderer-components @kind component */
import { Button, Field, Flex, SegmentedControl, Stack } from '@drizztdourden08/tessera/primitives';
import { useT } from '@drizztdourden08/brock-react';
import { capacityOf } from '../behavior/capacity-of';
import { useFieldSet } from '../../../behavior/useFieldSet';
import { itemFieldChange } from '../behavior/item-field-change';
import { useMagicUseOptions } from '../behavior/useMagicUseOptions';
import { valueOf } from '../behavior/value-of';
import {
  ARROWS_ID, ARROW_CAPACITY, ARROW_UPGRADES_ID, BOMBS_ID, BOMB_CAPACITY, BOMB_UPGRADES_ID, HALF_HEART, HEALTH_CAPACITY_ID, HEALTH_ID,
  HEART_PIECES_ID, HEART_PIECES_PER_HEART, HEART_UNITS, MAGIC_ID, MAGIC_USE_ID, RUPEES_ID, SAFE_RUPEES,
} from '../ItemsTab.constants';
import type { FieldEditProps } from '../../../behavior/studio-tab.type';
import { CounterRow } from './CounterRow';

/** The counters of the file: rupees, bombs, arrows, hearts, health, heart pieces, magic and what magic costs. */
const CounterFields = (edit: FieldEditProps) => {
  const { block, readOnly } = edit;
  const t = useT();
  const set = useFieldSet(edit, itemFieldChange);
  const magicUse = useMagicUseOptions();
  const of = (max: number): string => t('save-studio-items:counter.of', { max });

  return (
    <Stack gap="sm">
      <Flex gap="sm" align="end">
        <CounterRow {...edit} fieldId={RUPEES_ID} />
        <Button variant="ghost" size="sm" disabled={readOnly} onClick={() => set(RUPEES_ID, Math.max(valueOf(block, RUPEES_ID), SAFE_RUPEES))}>
          {t('save-studio-items:counter.max')}
        </Button>
      </Flex>
      <CounterRow {...edit} fieldId={BOMBS_ID} suffix={of(capacityOf(block, BOMB_CAPACITY, BOMB_UPGRADES_ID))} />
      <CounterRow {...edit} fieldId={ARROWS_ID} suffix={of(capacityOf(block, ARROW_CAPACITY, ARROW_UPGRADES_ID))} />
      <CounterRow {...edit} fieldId={HEALTH_CAPACITY_ID} unit={HEART_UNITS} label={t('save-studio-items:counter.hearts')} />
      <CounterRow {...edit} fieldId={HEALTH_ID} unit={HEART_UNITS} step={HALF_HEART} label={t('save-studio-items:counter.health')} />
      <CounterRow {...edit} fieldId={HEART_PIECES_ID} suffix={of(HEART_PIECES_PER_HEART)} />
      <CounterRow {...edit} fieldId={MAGIC_ID} />
      <Field label={t('save-fields:counter.magic-use')}>
        <SegmentedControl
          size="sm"
          disabled={readOnly}
          value={String(valueOf(block, MAGIC_USE_ID))}
          options={magicUse}
          onChange={(next) => set(MAGIC_USE_ID, Number(next))}
        />
      </Field>
    </Stack>
  );
};

export { CounterFields };
