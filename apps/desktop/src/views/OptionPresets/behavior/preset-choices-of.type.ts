/* @layer renderer-components @kind types */
import type { SelectOption } from '@drizztdourden08/tessera/primitives';
import type { OwnPreset, PresetValues } from '@app/option-presets';

interface PresetChoices {
  options: readonly SelectOption[];
  picked: SelectOption;
  pickedOwn: OwnPreset | undefined;
  valuesOf: ReadonlyMap<string, PresetValues>;
}

export type { PresetChoices };
