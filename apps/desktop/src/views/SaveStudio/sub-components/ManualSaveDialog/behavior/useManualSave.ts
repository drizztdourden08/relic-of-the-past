/* @layer renderer-components @kind hook */
import { useCallback, useState } from 'react';
import type { Point } from '@rotp/game-core';
import { BUILDING, FIRST_FORM, IDLE } from '../ManualSaveDialog.constants';
import type { BuildState, ManualForm, ManualSaveParams, ManualSaveState, SetManualField } from '../ManualSaveDialog.type';
import { defaultSaveName } from './default-save-name';
import { fitPlace } from './fit-place';
import { placeOf } from './place-of';

const useManualSave = ({ block, presetName, fileName, onBuild }: ManualSaveParams): ManualSaveState => {
  const [form, setForm] = useState<ManualForm>(() => ({ ...FIRST_FORM, name: defaultSaveName(presetName, fileName) }));
  const [state, setState] = useState<BuildState>(IDLE);
  const name = form.name.trim();
  const canBuild = form.screenId !== null && name !== '' && state.phase !== 'building';

  const set = useCallback<SetManualField>((key, value) => {
    setForm((current) => fitPlace(current, { ...current, [key]: value }));
    setState(IDLE);
  }, []);

  const moveTo = useCallback(({ x, y }: Point) => {
    setForm((current) => ({ ...current, mode: 'px', x, y }));
    setState(IDLE);
  }, []);

  const build = useCallback(async () => {
    const place = placeOf(form);
    if (place === null || name === '') return;
    setState(BUILDING);
    setState({ phase: 'done', result: await onBuild(block, place, name) });
  }, [form, name, block, onBuild]);

  return { form, state, canBuild, set, moveTo, build };
};

export { useManualSave };
