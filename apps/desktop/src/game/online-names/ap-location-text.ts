/* @layer bridge-wasm @kind logic */
import { checkIdOfLocation, virtualCheckIdOf } from '@rotp/randomizer';
import { inGameLanguage } from '@app/shell/game-locale';
import { onlineSlotName } from '@app/randomizer/rotp-randomizer/online-slot-name-slot';
import { checkName, checkNameElsewhere } from '../record-text';
import { gameOfPlayer } from './game-of-player';
import { hasRecordedNames } from './has-recorded-names';
import { locationKeyOfApName } from './location-key-of-ap-name';

const apLocationText = (name: string, owner?: string): string => {
  const game = owner === undefined ? undefined : gameOfPlayer(owner);
  const key = hasRecordedNames(game) ? locationKeyOfApName(name) : undefined;
  if (key === undefined) return name;
  const isHere = owner === undefined || owner === onlineSlotName.current;
  const read = isHere ? checkName : checkNameElsewhere;
  return inGameLanguage(() => read({ id: checkIdOfLocation(key) ?? virtualCheckIdOf(key), name }));
};

export { apLocationText };
