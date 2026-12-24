/* @layer renderer-widgets @kind types */
import type { DetectedDevice, ExtraVerb, InputProfile } from '@rotp/input-mapping';
import type { ButtonIcon, InputBinding, ModernBindings, SlotAssignment, SlotIndex, SnesButton } from '@rotp/game-data';
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import type { InputManager } from '@app/input/input-manager/input-manager';

interface LiveControl {
  id: string;
  action: string;
  label: string;
  binding: InputBinding;
  icon: ButtonIcon | null;
  device: string;
}

interface ControlSectionData {
  id: string;
  title: string | null;
  controls: LiveControl[];
}

interface InputSetup {
  profile: InputProfile | null;
  devices: DetectedDevice[];
}

interface ClassicSectionArgs {
  setup: InputSetup;
  nameOf: (button: SnesButton) => string;
}

interface ModernSectionsArgs {
  setup: InputSetup;
  bindings: ModernBindings;
  assignments: Partial<Record<SlotIndex, SlotAssignment>>;
  others: readonly InputBinding[];
  extraVerbs: readonly ExtraVerb[];
  t: I18n['t'];
}

interface LivePress {
  ids: ReadonlySet<string>;
  device: string | null;
}

type PressSource = Pick<InputManager, 'allPressedKeys' | 'hidStates' | 'allowed'>;

interface ControlSectionProps {
  section: ControlSectionData;
  pressed: ReadonlySet<string>;
}

interface ControlTileProps {
  control: LiveControl;
  pressed: boolean;
}

export type {
  ClassicSectionArgs, ControlSectionData, ControlSectionProps, ControlTileProps, InputSetup, LiveControl, LivePress, ModernSectionsArgs, PressSource,
};
