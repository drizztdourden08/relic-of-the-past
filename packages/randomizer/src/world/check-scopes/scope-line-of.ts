/* @layer shared-game @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';
import { optionText } from '../options/option-text';
import { settingOfPlace } from '../setting-pattern';
import { ownListOf } from './own-list-of';
import { sharedCountOf } from './shared-count-of';
import type { BlockSetting, SettingPlace } from '../setting-pattern';
import type { CheckGroup, ScopeSetting } from './check-scopes.type';

const scopeLineOf = (setting: BlockSetting, { id, label }: SettingPlace, groups: readonly CheckGroup[]): Text => {
  const { way, share: [least, most] } = settingOfPlace(setting, id) as ScopeSetting;
  const own = ownListOf(setting);
  const countOf = (percent: number): number => groups.reduce((sum, { checks }) => sum + sharedCountOf(checks.length, percent), 0);
  const [from, to] = [countOf(least), countOf(most)];
  return msg('randomizer-world:block.scope.preview', {
    way: way === 'by-seed' && from === to ? 'exact' : way,
    get place() { return optionText(label); },
    total: groups.reduce((sum, { checks }) => sum + checks.length, 0),
    from,
    to,
    count: groups.reduce((sum, { checks }) => sum + checks.filter((check) => own.has(check)).length, 0),
  });
};

export { scopeLineOf };
