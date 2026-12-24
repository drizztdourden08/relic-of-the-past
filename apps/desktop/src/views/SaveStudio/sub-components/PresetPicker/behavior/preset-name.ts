/* @layer renderer-components @kind logic */
import { getCheck, getDungeon } from '@rotp/game-data';
import type { PresetTarget, SavePreset } from '@rotp/navigation';
import { checkName, placeName } from '@app/game/record-text';
import { dynamicText } from '../../../behavior/dynamic-text';

const subjectOf = (target: PresetTarget): string | undefined => {
  if (target.kind === 'loadout') return undefined;
  return target.kind === 'event-ready' ? checkName(getCheck(target.checkId)) : placeName(getDungeon(target.dungeonId));
};

const presetName = ({ nameKey, target }: SavePreset): string => {
  const name = subjectOf(target);
  return dynamicText(nameKey, name === undefined ? undefined : { name });
};

export { presetName };
