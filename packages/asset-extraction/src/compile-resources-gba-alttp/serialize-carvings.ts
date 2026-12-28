/* @layer shared-asset-extraction @kind logic */
import type { GbaCarvings } from '../sources/gba-alttp';
import { LUMBERJACK_CARVING_COUNT } from './quest-records.constants';
import { wordsToBuffer } from './words-to-buffer';

type CarvingPicture = GbaCarvings['pictures'][number];

const serializePicture = ({ palette, parts, tiles }: CarvingPicture): Buffer => Buffer.concat([
  Buffer.from([palette, parts.length]),
  ...parts.map(part => Buffer.from([part.x & 0xff, part.y & 0xff, part.charFlags & 0xff, part.charFlags >>> 8, part.size])),
  ...tiles.flatMap(({ tile, snes4bpp }) => [Buffer.from([tile]), snes4bpp]),
]);

const serializeCarvings = (carvings: GbaCarvings): Buffer[] => {
  const { room, properties, aboveRiddles, offsets, woodPalette, woodFirstColour, woodColours, pictures } = carvings;
  if (aboveRiddles.length !== LUMBERJACK_CARVING_COUNT) throw new Error('The carvings record does not have the shape the core reads');
  return [
    Buffer.from([
      room & 0xff, room >>> 8,
      ...properties,
      ...aboveRiddles,
      ...offsets.flatMap(({ x, y }) => [x & 0xff, y & 0xff]),
      woodPalette, woodFirstColour,
    ]),
    wordsToBuffer(Uint16Array.from(woodColours)),
    ...pictures.map(serializePicture),
  ];
};

export { serializeCarvings };
