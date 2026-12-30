/* @layer shared-game @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { SettingChoice, SettingShares, SharesField } from '../setting-pattern';

const findSharesField = (of: readonly SettingChoice[], start: SettingShares): SharesField => ({
  kind: 'shares', label: msg('randomizer-world:block.bushes.contents'), of, start, shown: ({ way }) => way === 'custom',
});

export { findSharesField };
