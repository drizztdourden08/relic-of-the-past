/* @layer shared-input @kind logic */
import { sameControl } from '../same-control';
import { roleBinding } from './role-binding';
import { withRoleButtons } from './with-role-buttons';
import type { ExtraVerbUse } from '../extra-verbs/extra-verbs.type';

const withOwnCancel = (use: ExtraVerbUse): ExtraVerbUse => {
  const cancel = roleBinding(use, { kind: 'cancel' });
  if (!cancel) return use;
  const { core } = use.bindings;
  const confirm = sameControl(core.confirm, cancel) ? core.cancel : core.confirm;
  return { ...use, bindings: { ...use.bindings, core: { ...core, confirm, cancel } } };
};

const menuUse = (use: ExtraVerbUse, hasRoleButtons: boolean): ExtraVerbUse => (
  hasRoleButtons ? withRoleButtons(use) : withOwnCancel(use)
);

export { menuUse };
