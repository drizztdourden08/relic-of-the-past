/* @layer renderer-lib @kind logic */
import { extraVerbBinding, roleBinding } from '@rotp/input-mapping';
import { CORE_PRESSES, EXTRA_PRESSES, LOOK_PRESSES, NO_BINDING } from './menu-presses.constants';
import type { ExtraVerbUse } from '@rotp/input-mapping';
import type { PressBinding } from './press-bindings.type';

const ownMapButton = (use: ExtraVerbUse): PressBinding[] => {
  const binding = roleBinding(use, { kind: 'map' });
  return binding ? [['map', binding]] : [];
};

const lookBindings = (use: ExtraVerbUse): PressBinding[] => {
  const isByKeys = use.bindings.core.confirm.type === 'keyboard';
  return LOOK_PRESSES.map(([press, verb, key]) => [press, extraVerbBinding(verb, use) ?? (isByKeys ? key : NO_BINDING)]);
};

const pressBindings = (use: ExtraVerbUse): PressBinding[] => [
  ...CORE_PRESSES.map(([press, verb]): PressBinding => [press, use.bindings.core[verb]]),
  ...ownMapButton(use),
  ...EXTRA_PRESSES.map(([press, verb]): PressBinding => [press, extraVerbBinding(verb, use) ?? NO_BINDING]),
  ...lookBindings(use),
];

export { pressBindings };
