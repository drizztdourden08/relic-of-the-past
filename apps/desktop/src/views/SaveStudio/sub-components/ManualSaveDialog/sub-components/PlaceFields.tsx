/* @layer renderer-components @kind component */
import { useMemo } from 'react';
import { Combobox, Field, Flex, SegmentedControl } from '@drizztdourden08/tessera/primitives';
import { NumberField } from '@drizztdourden08/tessera/composites';
import { useT } from '@drizztdourden08/brock-react';
import { FACINGS, FACING_KEYS, MODE_HINT_KEYS, MODE_KEYS, MODE_MAX, POSITION_MODES } from '../ManualSaveDialog.constants';
import { useScreenRows } from '../behavior/useScreenRows';
import type { PlaceFieldsProps } from '../ManualSaveDialog.type';

/** Where Link stands in the save: the screen by its id, a position on it, and the way he faces. */
const PlaceFields = ({ form, disabled, onSet }: PlaceFieldsProps) => {
  const t = useT();
  const rows = useScreenRows();
  const { screenId, mode, x, y, facing } = form;
  const modes = useMemo(() => POSITION_MODES.map((value) => ({ value, label: t(MODE_KEYS[value]) })), [t]);
  const facings = useMemo(() => FACINGS.map((value) => ({ value, label: t(FACING_KEYS[value]) })), [t]);
  const placed = mode !== 'arrival';

  return (
    <>
      <Field label={t('save-studio-manual:screen.label')} hint={t('save-studio-manual:screen.hint')}>
        <Combobox
          items={rows}
          valueField="id"
          getLabel="label"
          groupBy="group"
          value={screenId}
          placeholder={t('save-studio-manual:screen.placeholder')}
          emptyText={t('save-studio-manual:screen.none')}
          grow
          aria-label={t('save-studio-manual:screen.label')}
          disabled={disabled}
          onChange={(next) => onSet('screenId', next)}
        />
      </Field>
      <Field label={t('save-studio-manual:position.label')} hint={t(MODE_HINT_KEYS[mode])}>
        <Flex gap="sm" align="center" wrap>
          <SegmentedControl size="sm" value={mode} options={modes} disabled={disabled} onChange={(next) => onSet('mode', next)} />
          <NumberField
            label={t('save-studio-manual:position.x')}
            value={x}
            min={0}
            max={MODE_MAX[mode]}
            scrub={false}
            wheel={false}
            disabled={disabled || !placed}
            onChange={(next) => onSet('x', next)}
          />
          <NumberField
            label={t('save-studio-manual:position.y')}
            value={y}
            min={0}
            max={MODE_MAX[mode]}
            scrub={false}
            wheel={false}
            disabled={disabled || !placed}
            onChange={(next) => onSet('y', next)}
          />
        </Flex>
      </Field>
      <Field label={t('save-studio-manual:facing.label')}>
        <SegmentedControl size="sm" value={facing} options={facings} disabled={disabled} onChange={(next) => onSet('facing', next)} />
      </Field>
    </>
  );
};

export { PlaceFields };
