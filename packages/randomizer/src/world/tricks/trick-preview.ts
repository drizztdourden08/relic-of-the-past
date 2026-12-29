/* @layer shared-game @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';
import { FEATURES_BY_ID, trickLocksOf } from '@rotp/features';
import { optionText } from '../options/option-text';
import { trickNameText } from './trick-name-text';
import { trickPlacesLine } from './trick-places-line';
import { tricksOfSetting } from './tricks-of-setting';
import type { BlockSetting } from '../setting-pattern';
import type { LogicTrickId } from './trick-logic.type';

const settingNames = (ids: readonly string[]): string =>
  ids.map((id) => optionText(FEATURES_BY_ID[id]?.label ?? id)).join(', ');

const trickLine = (trick: LogicTrickId): Text => msg('randomizer-world:block.tricks.preview.trick', {
  get trick() { return optionText(trickNameText(trick)); },
  get places() { return trickPlacesLine(trick); },
});

const trickPreview = (setting: BlockSetting): readonly Text[] => {
  const tricks = tricksOfSetting(setting);
  if (tricks.length === 0) return [msg('randomizer-world:block.tricks.preview.none')];
  const { off, on } = trickLocksOf(tricks);
  return [
    ...tricks.map(trickLine),
    ...(off.length === 0 ? [] : [msg('randomizer-world:block.tricks.preview.off', { get fixes() { return settingNames(off); } })]),
    ...(on.length === 0 ? [] : [msg('randomizer-world:block.tricks.preview.on', { get switches() { return settingNames(on); } })]),
    msg('randomizer-world:block.tricks.preview.safe'),
  ];
};

export { trickPreview };
