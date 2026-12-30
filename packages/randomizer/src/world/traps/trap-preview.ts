/* @layer shared-game @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';
import { optionText } from '../options/option-text';
import { TRAP_CHOICES } from './trap-choices.constants';
import type { BlockSetting, SettingFields, SettingRange } from '../setting-pattern';
import type { TrapFields } from './traps.type';

const spanOf = ([from, to]: SettingRange): string => (from === to ? String(from) : `${from}-${to}`);

const trapPreview = (setting: BlockSetting): readonly Text[] => {
  const { share, kinds, bees, look } = (setting as BlockSetting<SettingFields, TrapFields>).common;
  if (share[1] === 0) return [msg('randomizer-world:block.traps.preview.none')];
  const held = TRAP_CHOICES.filter(({ value }) => (kinds[value] ?? 0) > 0);
  return [
    msg('randomizer-world:block.traps.preview.share', { share: spanOf(share) }),
    msg('randomizer-world:block.traps.preview.kinds', { get kinds() { return held.map(({ label }) => optionText(label)).join(', '); } }),
    ...((kinds['bees'] ?? 0) > 0 ? [msg('randomizer-world:block.traps.preview.bees', { bees: spanOf(bees) })] : []),
    msg('randomizer-world:block.traps.preview.look', { look }),
    msg('randomizer-world:block.traps.preview.safe'),
  ];
};

export { trapPreview };
