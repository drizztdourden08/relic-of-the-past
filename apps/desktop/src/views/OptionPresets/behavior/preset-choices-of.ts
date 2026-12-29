/* @layer renderer-components @kind logic */
import { NO_PRESET, READY_PREFIX } from '../OptionPresets.constants';
import type { PresetShelf, ReadyPreset } from '../OptionPresets.type';
import type { PresetChoices } from './preset-choices-of.type';

const presetChoicesOf = (
  { own, isInUse }: Pick<PresetShelf, 'own' | 'isInUse'>, ready: readonly ReadyPreset[], ownSetting: string,
): PresetChoices => {
  const entries = [
    ...ready.map(({ id, label, help, values }) => ({ option: { value: `${READY_PREFIX}${id}`, label, description: help }, values })),
    ...own.map(({ id, name, values }) => ({ option: { value: id, label: name }, values })),
  ];
  const all = entries.map(({ option }) => option);
  const used = entries.find(({ values }) => isInUse(values))?.option;
  const picked = used ?? { value: NO_PRESET, label: ownSetting };
  return {
    options: used === undefined ? [picked, ...all] : all,
    picked,
    pickedOwn: own.find(({ values }) => isInUse(values)),
    valuesOf: new Map(entries.map(({ option, values }) => [option.value, values])),
  };
};

export { presetChoicesOf };
