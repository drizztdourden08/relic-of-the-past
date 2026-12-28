/* @layer renderer-components @kind constants */
import type { ComponentType } from 'react';
import type { PadPart } from '@app/input/pad-art';
import type { PadPartProps } from '../PadDrawing.type';
import { PadButton } from './PadButton';
import { PadCross } from './PadCross';
import { PadStick } from './PadStick';
import { PadTrigger } from './PadTrigger';

const PART_ART: Readonly<Record<PadPart['kind'], ComponentType<PadPartProps>>> = {
  button: PadButton, analog: PadTrigger, stick: PadStick, dpad: PadCross,
};

export { PART_ART };
