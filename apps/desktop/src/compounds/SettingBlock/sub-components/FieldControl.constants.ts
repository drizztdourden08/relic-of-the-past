/* @layer renderer-components @kind constants */
import type { ComponentType } from 'react';
import type { SettingField } from '@rotp/randomizer';
import { PickControl } from './PickControl';
import { SharesControl } from './SharesControl';
import { SliderControl } from './SliderControl';
import { SwitchControl } from './SwitchControl';
import { TicksControl } from './TicksControl';
import type { FieldControlProps } from '../SettingBlock.type';

const FIELD_CONTROLS: Readonly<Record<SettingField['kind'], ComponentType<FieldControlProps>>> = {
  pick: PickControl,
  number: SliderControl,
  range: SliderControl,
  switch: SwitchControl,
  ticks: TicksControl,
  shares: SharesControl,
};

export { FIELD_CONTROLS };
