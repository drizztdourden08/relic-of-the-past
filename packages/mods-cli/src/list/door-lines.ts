/* @layer packages @kind logic */
import { FIRST_DARK_AREA } from './door-lines.constants';
import { OUTDOOR_DOORS } from './outdoor-doors.constants';

const wayTo = (area: string, marks: readonly string[]): string => {
  if (Number.parseInt(area, 16) >= FIRST_DARK_AREA) return 'in the dark world';
  if (marks.includes('start')) return 'on foot after the opening';
  return marks.includes('item') ? 'needs an item to get there or in' : 'the way there is not known';
};

const doorLines = (): string[] => {
  const doors = OUTDOOR_DOORS.map((door) => door.split(' '));
  return doors.map(([area = '', place = '', entrance = '', room = '', ...marks], door) => {
    const others = doors.flatMap(([, , other], at) => (other === entrance && at !== door ? [at] : []));
    const more = others.length === 0 ? 'no other door leads to that place' : `also reached by ${others.join(', ')}`;
    const parts = [wayTo(area, marks), marks.includes('shut') ? 'shut or hidden at first' : 'open', ...(marks.includes('dungeon') ? ['a dungeon'] : []), more];
    return `${door}  area 0x${area}  at ${place.replace(',', ', ')}  room 0x${room}  ${parts.join(', ')}`;
  });
};

export { doorLines };
