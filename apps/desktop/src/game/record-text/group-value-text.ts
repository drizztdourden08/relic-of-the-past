/* @layer renderer-app @kind logic */
import type { Text } from '@drizztdourden08/brock-core/i18n';
import { findOne, groupValueLabel } from '@rotp/game-data';
import { CHECK_KIND_DIMENSION, CHECK_KIND_TEXTS } from './check-kind-texts.constants';
import { placeName } from './place-name';
import { screenName } from './screen-name';
import type { NamedRecord } from './record-text.type';

const recordGroupText = (value: string): string => {
  const isNamed = ({ name }: NamedRecord): boolean => name === value;
  const place = findOne('area', isNamed) ?? findOne('dungeon', isNamed);
  if (place !== undefined) return placeName(place);
  const screen = findOne('screen', isNamed);
  return screen === undefined ? value : screenName(screen);
};

const groupValueText = (dimension: string, value: string): Text => {
  if (dimension === CHECK_KIND_DIMENSION) return CHECK_KIND_TEXTS[value] ?? value;
  const label = groupValueLabel(value);
  return typeof label === 'string' ? recordGroupText(label) : label;
};

export { groupValueText };
