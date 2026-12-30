/* @layer shared-game @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { SHARED_PLACE, isLedOff } from '../setting-pattern';
import { scopeLineOf } from './scope-line-of';
import type { SettingBlock } from '../setting-pattern';
import type { CheckGroup } from './check-scopes.type';

const scopePreviewOf = (lead: string, groups: readonly CheckGroup[]): SettingBlock['preview'] => (setting) => {
  if (isLedOff({ lead }, setting)) return [msg('randomizer-world:block.scope.preview.off')];
  if (setting.shared) return [scopeLineOf(setting, SHARED_PLACE, groups)];
  return groups.map((group) => scopeLineOf(setting, group, [group]));
};

export { scopePreviewOf };
