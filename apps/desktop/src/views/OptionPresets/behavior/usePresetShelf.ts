/* @layer renderer-components @kind hook */
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { heldPresetValues } from '@rotp/randomizer';
import { isPresetInUse, presetFiles, presetScopeKeys, textOfPreset, withPresetValues } from '@app/option-presets';
import type { OwnPreset, PresetDraft } from '@app/option-presets';
import { useOptionPresetsStore } from '@app/stores/option-presets-store';
import type { PresetQuestion, PresetShelf, PresetShelfParams, PresetValues } from '../OptionPresets.type';

/** The player's presets of one scope, and all that can be done with them. */
const usePresetShelf = ({ scope, values, onApply }: PresetShelfParams): PresetShelf => {
  const t = useT();
  const { presets, loaded, load, add, rename, remove } = useOptionPresetsStore();
  const [question, ask] = useState<PresetQuestion>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  useEffect(() => { void load(); }, [load]);

  const own = useMemo(() => presets.filter((preset) => preset.scope === scope), [presets, scope]);
  const isInUse = useCallback((held: PresetValues) => isPresetInUse(values, { scope, values: held }), [values, scope]);
  const apply = useMemo(
    () => (onApply === undefined ? undefined : (held: PresetValues) => onApply(withPresetValues(values, { scope, values: held }))),
    [onApply, scope, values],
  );
  const saveAs = useCallback(
    (name: string) => { add({ name, scope, values: heldPresetValues(values, presetScopeKeys(scope)) }); },
    [add, scope, values],
  );
  const addShared = useCallback((preset: PresetDraft) => { add(preset); }, [add]);
  const duplicate = useCallback(
    (preset: OwnPreset) => { add({ ...preset, name: t('views-randomizer:presets.duplicate.name', { name: preset.name }) }); },
    [add, t],
  );
  const copyText = useCallback((preset: OwnPreset) => {
    void navigator.clipboard.writeText(textOfPreset(preset)).then(() => setCopiedId(preset.id));
  }, []);
  const saveFile = useCallback((preset: OwnPreset) => { void presetFiles.save(preset); }, []);
  const removeOne = useCallback((preset: OwnPreset) => remove(preset.id), [remove]);

  return { own, loaded, copiedId, question, ask, isInUse, apply, saveAs, add: addShared, rename, duplicate, copyText, saveFile, remove: removeOne };
};

export { usePresetShelf };
