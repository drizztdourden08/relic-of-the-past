/* @layer renderer-components @kind constants */
import type { ComponentType } from 'react';
import type { SettingField } from '@rotp/randomizer';
import { NumberControl } from './NumberControl';
import { PickControl } from './PickControl';
import { RangeControl } from './RangeControl';
import { SharesControl } from './SharesControl';
import { SwitchControl } from './SwitchControl';
import { TicksControl } from './TicksControl';
import type { FieldControlProps } from '../SettingBlock.type';

const FIELD_CONTROLS = {
  pick: PickControl,
  number: NumberControl,
  range: RangeControl,
  switch: SwitchControl,
  ticks: TicksControl,
  shares: SharesControl,
} as unknown as Readonly<Record<SettingField['kind'], ComponentType<FieldControlProps>>>;

export { FIELD_CONTROLS };
