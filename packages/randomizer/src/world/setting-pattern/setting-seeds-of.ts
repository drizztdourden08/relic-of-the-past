/* @layer shared-game @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { toggleSeed } from '../options/toggle-seed';
import { codecOf } from './fields/codec-of';
import { placesOfBlock } from './places-of-block';
import { settingKeys } from './setting-keys';
import { settingRowName } from './setting-row-name';
import type { OptionSeed } from '../options.type';
import type { SettingBlock, SettingPlace } from './setting-block.type';
import type { SettingField } from './setting-field.type';

const fieldSeedsOf = (block: SettingBlock, key: string, field: SettingField, place?: SettingPlace): OptionSeed[] =>
  codecOf(field).rows(field).map(({ suffix, part, seed }) => ({
    ...seed,
    key: `${key}${suffix}`,
    displayName: settingRowName({ block, place, field: field.label, part }),
    group: block.group,
    implementation: 'active',
    sourceDefault: seed.baseline,
    locked: false,
    synthetic: true,
  }));

/** The rows of a block in the option catalog. The snapshot, the race code and the Archipelago file carry them like any other row. */
const settingSeedsOf = (block: SettingBlock): OptionSeed[] => [
  ...(block.places.length > 1 ? [toggleSeed({
    key: settingKeys.shared(block),
    displayName: settingRowName({ block, field: msg('randomizer-world:tpl.setting.shared') }),
    group: block.group,
    synthetic: true,
  }, block.sharedStart ?? true)] : []),
  ...Object.entries(block.common ?? {}).flatMap(([id, field]) => fieldSeedsOf(block, settingKeys.common(block, id), field)),
  ...placesOfBlock(block).flatMap((place) => Object.entries(block.fields)
    .flatMap(([id, field]) => fieldSeedsOf(block, settingKeys.place(block, place.id, id), field, place))),
];

export { settingSeedsOf };
