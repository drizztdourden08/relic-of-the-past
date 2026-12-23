/* @layer renderer-components @kind types */
import type { ControlsContext } from '@drizztdourden08/brock-input/renderer';
import type { HudLayout } from '@rotp/hud';
import type { FunctionMapping } from '@rotp/features';
import type { SlotAssignment, SlotIndex } from '@rotp/game-data';
import type { SettingsChange } from './controls-settings.type';

interface AbsentAssignment {
  index: SlotIndex;
  assignment: SlotAssignment;
}

interface AbsentAssignmentsProps {
  entries: AbsentAssignment[];
}

interface SchemeLayoutRowProps {
  value: string;
  layouts: readonly HudLayout[];
  disabled?: boolean;
  onChange: (layoutId: string) => void;
}

interface SlotsFooterProps {
  context: ControlsContext;
  assignments: Readonly<Record<SlotIndex, SlotAssignment>>;
  functions: readonly FunctionMapping[];
  onChange: SettingsChange;
}

export type { AbsentAssignment, AbsentAssignmentsProps, SchemeLayoutRowProps, SlotsFooterProps };
