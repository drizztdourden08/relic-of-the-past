/* @layer renderer-hud @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { SlotAssignment } from '@rotp/game-data';
import type { MenuRole } from './menu-data.type';

const ACTION_ROLE = 'action';
const CANCEL_ROLE = 'cancel';
const MAP_ROLE = 'map';

const ROLES: readonly MenuRole[] = [
  { id: ACTION_ROLE, name: msg('hud-items:role.action'), text: msg('hud-items:role.action.text') },
  { id: CANCEL_ROLE, name: msg('hud-items:role.cancel'), text: msg('hud-items:role.cancel.text') },
  { id: MAP_ROLE, name: msg('hud-items:role.map'), text: msg('hud-items:role.map.text') },
];

const ROLE_TARGETS: Readonly<Partial<Record<string, SlotAssignment>>> = {
  [ACTION_ROLE]: { kind: 'action' },
  [CANCEL_ROLE]: { kind: 'cancel' },
  [MAP_ROLE]: { kind: 'map' },
};

export { ACTION_ROLE, CANCEL_ROLE, MAP_ROLE, ROLES, ROLE_TARGETS };
