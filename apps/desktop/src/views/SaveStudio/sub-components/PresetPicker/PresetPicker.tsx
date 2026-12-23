/* @layer renderer-components @kind component */
import { useCallback } from 'react';
import { Box, Button, EmptyState, Text } from '@drizztdourden08/tessera/primitives';
import { DialogShell, ItemList } from '@drizztdourden08/tessera/composites';
import { useT } from '@drizztdourden08/brock-react';
import { LIST_ROWS } from './PresetPicker.constants';
import { usePresetPick } from './behavior/usePresetPick';
import { usePresetRows } from './behavior/usePresetRows';
import { PresetPreview } from './sub-components/PresetPreview';
import type { PresetPickerProps, PresetRow } from './PresetPicker.type';
import './PresetPicker.css';

const idOf = ({ id }: PresetRow): string => id;

const nameOf = ({ name }: PresetRow): string => name;

const groupOf = ({ groupName }: PresetRow): string => groupName;

/** The preset picker: every preset by group, and what the picked one changes, before it lands as one change. */
const PresetPicker = ({ open, block, onApply, onClose }: PresetPickerProps) => {
  const t = useT();
  const { rows, groups } = usePresetRows();
  const pick = usePresetPick(rows, block);
  const { row, plan, selectedId, select } = pick;

  const apply = useCallback(() => {
    if (row === null || plan === null) return;
    onApply({ ...plan.change, labelArgs: { preset: row.name } });
    onClose();
  }, [row, plan, onApply, onClose]);

  const actions = (
    <>
      <Text variant="caption" tone="faint">{t('save-studio-presets:footer')}</Text>
      <Button variant="tertiary" onClick={onClose}>{t('save-studio-presets:cancel')}</Button>
      <Button variant="primary" disabled={plan === null || plan.change.writes.length === 0} onClick={apply}>
        {t('save-studio-presets:apply')}
      </Button>
    </>
  );

  return (
    <DialogShell open={open} onClose={onClose} size="lg" title={t('save-studio-presets:title')} actions={actions}>
      <Box className="preset-picker">
        <ItemList
          title={t('save-studio-presets:title')}
          showTitle={false}
          items={rows}
          getId={idOf}
          getName={nameOf}
          groupBy={groupOf}
          groups={groups}
          selectedId={selectedId}
          onSelect={select}
          maxRows={LIST_ROWS}
          filter
          filterPlaceholder={t('save-studio-presets:search')}
        />
        {row === null || plan === null
          ? <EmptyState message={t('save-studio-presets:empty.pick')} />
          : <PresetPreview pick={pick} row={row} plan={plan} />}
      </Box>
    </DialogShell>
  );
};

export { PresetPicker };
