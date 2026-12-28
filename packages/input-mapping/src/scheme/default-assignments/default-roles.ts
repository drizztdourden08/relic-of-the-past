/* @layer shared-input @kind logic */
import { FIXED_ROLES, ITEM_BUTTON } from './default-assignments.constants';
import type { DefaultRole } from './default-assignments.type';

const defaultRoles = (item: number): readonly DefaultRole[] => {
  if (item <= 0) return FIXED_ROLES;
  return [...FIXED_ROLES, { button: ITEM_BUTTON, assignment: { kind: 'item', hudItem: item } }];
};

export { defaultRoles };
