/* @layer packages @kind logic */
import { OBJECT_SHAPES } from '@rotp/mods/reference';
import type { ObjectShape } from '@rotp/mods/reference';
import { GROWS } from './object-lines.constants';

const objectLine = ({ box: [left, top, right, bottom], grow, size, objects }: ObjectShape): string => {
  const [across, down] = [grow[2] - grow[0], grow[3] - grow[1]];
  const grows = size === 'one' ? '' : `, each step ${across} wider and ${down} higher`;
  const names = objects.split(' ').map((object) => `0x${object}`).join(' ');
  return `from [${left}, ${top}] to [${right}, ${bottom}] around "at"  ${GROWS[size]}${grows}: ${names}`;
};

const objectLines = (): string[] => OBJECT_SHAPES.map(objectLine);

export { objectLines };
