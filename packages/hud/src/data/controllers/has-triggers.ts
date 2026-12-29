/* @layer shared-hud @kind logic */
import { CONTROLLER_MAPS } from './controllers.constants';
import type { HudControllerKind } from '../../types/hud-controls';

const hasTriggers = (kind: HudControllerKind): boolean => (
  kind === 'keyboard' || (kind !== 'touch' && CONTROLLER_MAPS[kind].more.includes('LEFT_TRIGGER'))
);

export { hasTriggers };
