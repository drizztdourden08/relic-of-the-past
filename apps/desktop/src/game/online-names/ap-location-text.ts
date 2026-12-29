/* @layer bridge-wasm @kind logic */
import { checkIdOfLocation, virtualCheckIdOf } from '@rotp/randomizer';
import { inGameLanguage } from '@app/shell/game-locale';
import { checkName } from '../record-text';
import { hasRecordedNames } from './has-recorded-names';
import { locationKeyOfApName } from './location-key-of-ap-name';

const apLocationText = (name: string, game?: string): string => {
  const key = hasRecordedNames(game) ? locationKeyOfApName(name) : undefined;
  if (key === undefined) return name;
  return inGameLanguage(() => checkName({ id: checkIdOfLocation(key) ?? virtualCheckIdOf(key), name }));
};

export { apLocationText };
