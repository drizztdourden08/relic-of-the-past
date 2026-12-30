/* @layer bridge-wasm @kind logic */
import type { FoundObject } from '../../../shadow-casting/object-finding';
import { valueAt } from '../value-at';
import { cellInside } from './box-of-thing';
import { OPENINGS } from './snow-things.constants';
import type { ThingWork } from './snow-things.type';

const leaveOpen = ({ draft, rules }: ThingWork, found: FoundObject): void => {
  const opening = OPENINGS.get(found.object.id);
  if (!opening) return;
  const { x, y, width, height, isRound, darkest = Infinity } = opening;
  for (let at = 0; at < width * height; at += 1) {
    const across = at % width, down = Math.floor(at / width), cell = cellInside(draft, found.x + x + across, found.y + y + down);
    const isIn = !isRound || Math.hypot((across + 0.5) / width - 0.5, (down + 0.5) / height - 0.5) < 0.5;
    if (cell >= 0 && isIn && valueAt(draft.light, cell) < darkest) rules.open(cell);
  }
};

export { leaveOpen };
