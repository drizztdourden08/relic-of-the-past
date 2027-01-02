/* @layer packages @kind logic */
import { START_ROOMS } from '@rotp/mods/reference';

const roomLine = (room: string): string => {
  const [number = '', wayIn = '', floor = '', size = '', ...places] = room.split(' ');
  const [left, top, right, bottom] = floor.split(',');
  const good = places.length === 0 ? 'none' : places.map((place) => `[${place.replace(',', ', ')}]`).join(' ');
  return `0x${number}  floor from [${left}, ${top}] to [${right}, ${bottom}], ${size} tiles free  way in at [${wayIn}, ${bottom}]  roomy places: ${good}`;
};

const roomLines = (): string[] => START_ROOMS.map(roomLine);

export { roomLines };
