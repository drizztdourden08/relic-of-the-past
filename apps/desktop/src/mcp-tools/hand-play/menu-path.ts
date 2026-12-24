/* @layer renderer-app @kind logic */
import { BOTTLE_LEAVE_COST, BOTTLE_SLOT, MENU_SLOT_COUNT, ROW_MOVES, SIDE_MOVES } from './menu-path.constants';
import type { MenuGrid, MenuTrail } from './menu-path.type';

const landing = ({ slots, owned }: MenuGrid, from: number, step: number): number => {
  let at = from;
  do {
    at = (at + step + MENU_SLOT_COUNT) % MENU_SLOT_COUNT;
  } while (at !== from && !owned.has(slots[at]));
  return at;
};

const trailsFrom = (grid: MenuGrid, { at, first, cost }: MenuTrail): MenuTrail[] => {
  const isBottle = grid.slots[at] === BOTTLE_SLOT;
  const moves = isBottle ? SIDE_MOVES : [...SIDE_MOVES, ...ROW_MOVES];
  return moves.map(({ button, step }) => ({
    at: landing(grid, at, step), first: first ?? button, cost: cost + (isBottle ? BOTTLE_LEAVE_COST : 1),
  }));
};

const nextMenuButton = (grid: MenuGrid, from: number, to: number): string => {
  const [start, goal] = [grid.slots.indexOf(from), grid.slots.indexOf(to)];
  if (start < 0 || goal < 0) return 'Right';
  const seen = new Set<number>();
  const open: MenuTrail[] = [{ at: start, first: null, cost: 0 }];
  while (open.length > 0) {
    open.sort((one, other) => one.cost - other.cost);
    const [trail] = open.splice(0, 1);
    if (trail.at === goal) return trail.first ?? 'Right';
    if (seen.has(trail.at)) continue;
    seen.add(trail.at);
    open.push(...trailsFrom(grid, trail));
  }
  return 'Right';
};

export { nextMenuButton };
