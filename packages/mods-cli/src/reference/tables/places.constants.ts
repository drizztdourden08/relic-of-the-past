/* @layer packages @kind constants */
import type { Place } from './places.type';

const PLACES: readonly Place[] = [
  { at: '0x10', bytes: '1', holds: 'what the game does: 7 indoors, 9 outdoors, 14 a text box, the map or the item menu, other numbers are loads and scenes' },
  { at: '0x11', bytes: '1', holds: 'the step inside of it, 0 in normal play' },
  { at: '0x15', bytes: '1', holds: 'write 1 after a change of the colours at 0xc500, so that the picture takes them over' },
  { at: '0x1a', bytes: '1', holds: 'a frame counter from 0 to 255' },
  { at: '0x1b', bytes: '1', holds: '1 indoors, 0 outdoors' },
  { at: '0x20', bytes: '2', holds: 'where the player stands from the top' },
  { at: '0x22', bytes: '2', holds: 'where the player stands from the left' },
  { at: '0x2f', bytes: '1', holds: 'where the player looks: 0 up, 2 down, 4 left, 6 right' },
  { at: '0x8a', bytes: '2', holds: 'the number of the outdoor area' },
  { at: '0xa0', bytes: '2', holds: 'the number of the room' },
  { at: '0xee', bytes: '1', holds: '1 on the lower floor of a room, 0 on the upper one' },
  { at: '0x1cf0', bytes: '2', holds: 'the number of the line in the text box' },
  { at: '0xc500', bytes: '512', holds: 'the 256 colours of the picture, two bytes each: 5 bits red, 5 bits green, 5 bits blue, red lowest' },
  { at: '0xf340 to 0xf357', bytes: '1 each', holds: 'the things the player owns, 0 when missing. 0xf343 is the number of bombs' },
  { at: '0xf359', bytes: '1', holds: 'sword level, 0 to 4' },
  { at: '0xf35a', bytes: '1', holds: 'shield level, 0 to 3' },
  { at: '0xf35b', bytes: '1', holds: 'mail level, 0 to 2' },
  { at: '0xf35c to 0xf35f', bytes: '1 each', holds: 'the four bottles: 0 or 1 not there, 2 empty, 3 red, 4 green, 5 blue potion, 6 fairy, 7 bee, 8 good bee' },
  { at: '0xf360', bytes: '2', holds: 'rupees, 999 at most, or 9999 with a setting of the app. The number on the screen counts up to it' },
  { at: '0xf36c', bytes: '1', holds: 'the most health, in eighths of a heart' },
  { at: '0xf36d', bytes: '1', holds: 'health, in eighths of a heart' },
  { at: '0xf36e', bytes: '1', holds: 'magic, 0 to 128' },
  { at: '0xf36f', bytes: '1', holds: 'small keys of the dungeon' },
  { at: '0xf370', bytes: '1', holds: 'how often the space for bombs grew, 0 to 7: 10, 15, 20, 25, 30, 35, 40 or 50 bombs' },
  { at: '0xf371', bytes: '1', holds: 'how often the space for arrows grew, 0 to 7: 30, 35, 40, 45, 50, 55, 60 or 70 arrows' },
  { at: '0xf377', bytes: '1', holds: 'arrows' },
  { at: '0x1ffe0 to 0x1ffff', bytes: '32', holds: 'unused by the game. Good for a test, but use `memory` for what has to stay' },
];

const SPRITE_PLACES: readonly Place[] = [
  { at: '0xd00', bytes: '1', holds: 'place from the top in pixels of the world, the same as `game.y`, low byte' },
  { at: '0xd20', bytes: '1', holds: 'place from the top, high byte' },
  { at: '0xd10', bytes: '1', holds: 'place from the left in pixels of the world, the same as `game.x`, low byte' },
  { at: '0xd30', bytes: '1', holds: 'place from the left, high byte' },
  { at: '0xd40', bytes: '1', holds: 'speed down, signed, sixteenths of a pixel for each frame' },
  { at: '0xd50', bytes: '1', holds: 'speed to the right, signed, the same unit' },
  { at: '0xdd0', bytes: '1', holds: 'state: 0 the place is empty, 1 falls into a pit, 3 sinks in deep water, 6 and 7 being defeated, 9 in play, 10 carried by the player, 11 frozen' },
  { at: '0xe20', bytes: '1', holds: 'type' },
  { at: '0xe50', bytes: '1', holds: 'health, in points' },
  { at: '0xf20', bytes: '1', holds: 'floor: 1 lower, 0 upper' },
  { at: '0xb58', bytes: '1', holds: 'frames for which it stays stunned or frozen' },
];

export { PLACES, SPRITE_PLACES };
export type { Place };
