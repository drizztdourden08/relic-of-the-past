/* @layer shared-input @kind logic */
import { sameControl } from '../same-control';
import { roleBinding } from './role-binding';
import type { InputBinding } from '@rotp/game-data';
import type { ExtraVerbUse } from '../extra-verbs/extra-verbs.type';

const otherThan = (taken: InputBinding, choices: readonly InputBinding[]): InputBinding => (
  choices.find((one) => !sameControl(one, taken)) ?? { type: 'none' }
);

const withRoleButtons = (use: ExtraVerbUse): ExtraVerbUse => {
  const { core, slots } = use.bindings;
  const action = roleBinding(use, { kind: 'action' });
  const back = roleBinding(use, { kind: 'cancel' }) ?? roleBinding(use, { kind: 'sword' });
  const confirm = action ?? otherThan(back ?? core.cancel, [core.confirm, core.cancel]);
  const cancel = back ?? otherThan(confirm, [core.cancel, core.confirm]);
  const free = slots.filter(({ binding }) => !sameControl(binding, confirm) && !sameControl(binding, cancel));
  return { ...use, bindings: { ...use.bindings, core: { ...core, confirm, cancel }, slots: free } };
};

export { withRoleButtons };
