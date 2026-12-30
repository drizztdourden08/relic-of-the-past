/* @layer shared-game @kind types */
import type { CheckId } from '@rotp/game-data';
import type { Text } from '@drizztdourden08/brock-core/i18n';
import type { OptionGroupId } from '../options.type';
import type { PickField, RangeField, SettingBlock, SettingFields, SettingPlace, ValuesOfFields } from '../setting-pattern';

interface CheckGroup extends SettingPlace {
  checks: readonly CheckId[];
}

type ScopeFields = { way: PickField; share: RangeField };

type ScopeSetting = ValuesOfFields<ScopeFields>;

type ScopeBlock = SettingBlock<ScopeFields, SettingFields> & { lead: string };

interface CheckScope {
  block: ScopeBlock;
  groups: readonly CheckGroup[];
}

interface CheckScopeParts {
  key: string;
  lead: string;
  label: Text;
  help: Text;
  leadLabel: Text;
  group: OptionGroupId;
  groups: readonly CheckGroup[];
}

export type { CheckGroup, CheckScope, CheckScopeParts, ScopeBlock, ScopeFields, ScopeSetting };
