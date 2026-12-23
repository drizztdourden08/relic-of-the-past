/* @layer renderer-components @kind types */
import type { BindingSlot } from '@drizztdourden08/brock-input';
import type { ControlsContext } from '@drizztdourden08/brock-input/renderer';
import type { FunctionMapping } from '@rotp/features';
import type { SettingsChange } from './controls-settings.type';

interface ClearClashArgs {
  context: ControlsContext;
  slots: readonly BindingSlot[];
  functions: readonly FunctionMapping[];
  onChange: SettingsChange;
}

export type { ClearClashArgs };
