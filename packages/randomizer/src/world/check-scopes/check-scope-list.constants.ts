/* @layer shared-game @kind constants */
import { KEY_DROP_SCOPE } from './key-drop-scope.constants';
import { PEOPLE_SCOPE } from './people-scope.constants';
import { WORLD_ITEM_SCOPE } from './world-item-scope.constants';
import type { CheckScope } from './check-scopes.type';

const CHECK_SCOPES: readonly CheckScope[] = [PEOPLE_SCOPE, WORLD_ITEM_SCOPE, KEY_DROP_SCOPE];

export { CHECK_SCOPES };
