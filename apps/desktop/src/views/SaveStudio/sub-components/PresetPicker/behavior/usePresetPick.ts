/* @layer renderer-components @kind hook */
import { useCallback, useMemo, useState } from 'react';
import { planPreset } from '@rotp/navigation';
import type { FillMode, PresetStart } from '@rotp/navigation';
import { FIRST_CHOICE } from '../PresetPicker.constants';
import type { PresetChoice, PresetPick, PresetRow } from '../PresetPicker.type';

const startOf = ({ fresh, keep }: PresetChoice): PresetStart => {
  if (!fresh) return 'file';
  return keep ? 'empty-kept' : 'empty';
};

/** The preset picked in the list, how it is filled, and the plan that choice gives on the draft's block. */
const usePresetPick = (rows: readonly PresetRow[], block: Uint8Array): PresetPick => {
  const [choice, setChoice] = useState<PresetChoice>(FIRST_CHOICE);
  const { selectedId, mode } = choice;
  const start = startOf(choice);

  const row = useMemo(() => rows.find(({ id }) => id === selectedId) ?? null, [rows, selectedId]);
  const plan = useMemo(
    () => (row === null ? null : planPreset({ target: row.preset.target, mode, block, start })),
    [row, mode, block, start],
  );

  const select = useCallback((id: string) => setChoice((current) => ({ ...current, selectedId: id })), []);
  const setMode = useCallback((next: FillMode) => setChoice((current) => ({ ...current, mode: next })), []);
  const setFresh = useCallback((fresh: boolean) => setChoice((current) => ({ ...current, fresh })), []);
  const setKeep = useCallback((keep: boolean) => setChoice((current) => ({ ...current, keep })), []);

  return { ...choice, row, plan, select, setMode, setFresh, setKeep };
};

export { usePresetPick };
