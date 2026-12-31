/* @layer packages @kind logic */
import { OUTDOOR_DOORS } from './outdoor-doors.constants';

const doorLines = (): string[] => {
  const doors = OUTDOOR_DOORS.map((door) => door.split(' '));
  return doors.map(([area = '', place = '', entrance = '', room = '', ...marks], door) => {
    const others = doors.flatMap(([, , other], at) => (other === entrance && at !== door ? [at] : []));
    const more = others.length === 0 ? 'no other door leads to that place' : `also reached by ${others.join(', ')}`;
    return `${door}  area 0x${area}  at ${place.replace(',', ', ')}  leads to room 0x${room}, ${more}${marks.includes('dungeon') ? ', a dungeon' : ''}, ${marks.includes('shut') ? 'shut or hidden at first' : 'open'}`;
  });
};

export { doorLines };
