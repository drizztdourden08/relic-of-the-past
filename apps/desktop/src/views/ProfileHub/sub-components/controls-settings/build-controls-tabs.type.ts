/* @layer renderer-components @kind types */
import type { I18n, Text } from '@drizztdourden08/brock-core/i18n';
import type { ControlSchemeId, FunctionMapping, GameSettings, TouchControlsSettings } from '@rotp/features';
import type { SlotAssignment, SlotIndex } from '@rotp/game-data';
import type { ExtraVerb } from '@rotp/input-mapping';
import type { SettingsChange } from './controls-settings.type';
import type { SlotClash } from './slot-clashes.type';

interface BuildControlsTabsArgs {
  settings: GameSettings;
  scheme: ControlSchemeId;
  experimental: boolean;
  touch: TouchControlsSettings;
  mobile: boolean;
  assignments: Readonly<Record<SlotIndex, SlotAssignment>>;
  functions: readonly FunctionMapping[];
  clashes: readonly SlotClash[];
  extraVerbs: readonly ExtraVerb[];
  onChange: SettingsChange;
  cheatsOffMessage: string;
  t: I18n['t'];
  text: (text: Text) => string;
}

export type { BuildControlsTabsArgs };
