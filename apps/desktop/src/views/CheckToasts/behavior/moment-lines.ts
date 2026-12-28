/* @layer renderer-components @kind logic */
import { checkName } from '@app/game/record-text';
import type { CheckToastEntry } from '../CheckToasts.type';
import { PLACE_AND_PART } from './moment-lines.constants';

const splitName = (name: string): { place: string; part: string } => {
  const [, place = '', part = name] = PLACE_AND_PART.exec(name) ?? [];
  return { place, part };
};

const momentLines = ({ check, more }: CheckToastEntry): string[] => {
  const lead = splitName(checkName(check)).place;
  const partsByPlace = new Map<string, string[]>();
  for (const { place, part } of more.map((entry) => splitName(checkName(entry)))) {
    const shown = place === lead ? '' : place;
    partsByPlace.set(shown, [...(partsByPlace.get(shown) ?? []), part]);
  }
  return [...partsByPlace].map(([place, parts]) => `${place}${parts.join(', ')}`);
};

export { momentLines };
