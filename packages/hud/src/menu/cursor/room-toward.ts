/* @layer shared-hud @kind logic */
import type { HudFocusNeighbours } from '../../types/hud-interact';
import type { HudMenuView } from '../menu-view.type';
import { ADDRESS_MARK } from '../moment/moment.constants';
import { HEADINGS } from './cursor.constants';

const centre = ({ map_left = 0, map_top = 0, map_wide = 0, map_tall = 0 }: Record<string, number>) => ({
  x: map_left + map_wide / 2, y: map_top + map_tall / 2,
});

const distanceInDirection = (advance: number, offset: number): number =>
  advance <= 0 || offset > advance ? Infinity : advance + 2 * offset;

const roomToward = (view: HudMenuView, direction: keyof HudFocusNeighbours): string | null => {
  const rooms = view.data.lists['map-rooms'] ?? [];
  const addresses = new Map(view.focusables.map(({ id }) => [id.split(ADDRESS_MARK)[1], id]));
  const from = rooms.find(({ id }) => addresses.get(id) === view.focused);
  if (!from) return addresses.get((rooms.find(room => room.numbers.here) ?? rooms[0])?.id) ?? null;
  const { along, sign } = HEADINGS[direction];
  const start = centre(from.numbers);
  const across = along === 'x' ? 'y' : 'x';
  let best = view.focused, distance = Infinity;
  for (const room of rooms) {
    const address = addresses.get(room.id);
    if (!address) continue;
    const spot = centre(room.numbers);
    const advance = (spot[along] - start[along]) * sign;
    const offset = Math.abs(spot[across] - start[across]);
    const cost = distanceInDirection(advance, offset);
    if (cost < distance) { best = address; distance = cost; }
  }
  return best;
};

export { roomToward };
