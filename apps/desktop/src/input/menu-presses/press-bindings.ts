/* @layer renderer-lib @kind logic */
import { extraVerbBinding } from '@rotp/input-mapping';
import { CORE_PRESSES, EXTRA_PRESSES, NO_BINDING } from './menu-presses.constants';
import type { ExtraVerbUse } from '@rotp/input-mapping';
import type { PressBinding } from './press-bindings.type';

const pressBindings = (use: ExtraVerbUse): PressBinding[] => [
  ...CORE_PRESSES.map(([press, verb]): PressBinding => [press, use.bindings.core[verb]]),
  ...EXTRA_PRESSES.map(([press, verb]): PressBinding => [press, extraVerbBinding(verb, use) ?? NO_BINDING]),
];

export { pressBindings };
