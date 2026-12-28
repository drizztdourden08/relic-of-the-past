/* @layer shared-asset-extraction @kind logic */
import type { GbaRomReader } from '../../../rom/gba-rom';
import {
  ENDING_AREA_TABLE, ENDING_ENTRANCE_BYTES, ENDING_ENTRANCE_TABLE, ENDING_EXIT_BYTES, ENDING_EXIT_TABLE,
  ENDING_FACING_COUNT, ENDING_FACING_SCENE, ENDING_FACING_TABLE,
  ENDING_FIRST_EXIT, ENDING_FIRST_SCENE, ENDING_OVERWORLD_SCENES, ENDING_PLACE_WORDS, ENDING_SCENE_COUNT,
  ENDING_SCENE_WORDS, ENDING_SPRITE_COUNT_TABLE, ENDING_SPRITE_PACK_TABLE, ENDING_SPRITE_PALETTE_TABLE,
  ENDING_SPRITE_X_POINTERS, ENDING_SPRITE_Y_POINTERS, ENDING_WORD_TABLES,
} from './ending-source.constants';
import { extractEndingCaption } from './extract-ending-caption';

const wordsAt = (rom: GbaRomReader, address: number, count: number): number[] => {
  const bytes = rom.romSlice(address, count * 2);
  return Array.from({ length: count }, (_, index) => bytes.readUInt16LE(index * 2));
};

const placeWords = (rom: GbaRomReader, scene: number): number[] => {
  if (scene < ENDING_OVERWORLD_SCENES) {
    return wordsAt(rom, ENDING_EXIT_TABLE + (ENDING_FIRST_EXIT + scene) * ENDING_EXIT_BYTES, ENDING_EXIT_BYTES / 2);
  }
  const entrance = wordsAt(rom, ENDING_AREA_TABLE + (ENDING_FIRST_SCENE + scene) * 2, 1)[0];
  return wordsAt(rom, ENDING_ENTRANCE_TABLE + entrance * ENDING_ENTRANCE_BYTES, ENDING_ENTRANCE_BYTES / 2);
};

const spriteWords = (rom: GbaRomReader, scene: number): number[] => {
  const row = ENDING_FIRST_SCENE + scene;
  const count = rom.romSlice(ENDING_SPRITE_COUNT_TABLE + row, 1)[0] + 1;
  const xs = wordsAt(rom, rom.romSlice(ENDING_SPRITE_X_POINTERS + row * 4, 4).readUInt32LE(0), count);
  const ys = wordsAt(rom, rom.romSlice(ENDING_SPRITE_Y_POINTERS + row * 4, 4).readUInt32LE(0), count);
  return xs.flatMap((x, index) => [x, ys[index]]);
};

const sceneWords = (rom: GbaRomReader, scene: number): number[] => {
  const row = ENDING_FIRST_SCENE + scene;
  const place = placeWords(rom, scene);
  return [
    ...place,
    ...new Array<number>(ENDING_PLACE_WORDS - place.length).fill(0),
    ...ENDING_WORD_TABLES.map(table => wordsAt(rom, table + row * 2, 1)[0]),
    rom.romSlice(ENDING_SPRITE_PACK_TABLE + row, 1)[0],
    rom.romSlice(ENDING_SPRITE_PALETTE_TABLE + row, 1)[0],
  ];
};

const wordBuffer = (words: number[]): Buffer => {
  const buffer = Buffer.alloc(words.length * 2);
  words.forEach((word, index) => buffer.writeUInt16LE(word & 0xffff, index * 2));
  return buffer;
};

const facingBytes = (rom: GbaRomReader, scene: number): Buffer =>
  scene === ENDING_FACING_SCENE ? rom.romSlice(ENDING_FACING_TABLE, ENDING_FACING_COUNT) : Buffer.alloc(0);

const extractEndingRecord = (rom: GbaRomReader): Buffer => {
  const scenes = Array.from({ length: ENDING_SCENE_COUNT }, (_, scene) => scene);
  const sprites = scenes.map(scene => wordBuffer(spriteWords(rom, scene)));
  const captions = scenes.map(scene => extractEndingCaption(rom, scene));
  let offset = ENDING_SCENE_COUNT * ENDING_SCENE_WORDS * 2;
  const spriteOffsets = sprites.map(block => (offset += block.length) - block.length);
  const captionOffsets = captions.map(block => (offset += block.length) - block.length);
  const facings = scenes.map(scene => facingBytes(rom, scene));
  const facingOffsets = facings.map(block => (offset += block.length) - block.length);
  const header = scenes.flatMap(scene => {
    const words = sceneWords(rom, scene);
    const blocks = [spriteOffsets[scene], captionOffsets[scene], captions[scene].length];
    const tail = [sprites[scene].length / 4, ...blocks, facingOffsets[scene], facings[scene].length];
    return [...words, ...tail, ...new Array<number>(ENDING_SCENE_WORDS - words.length - tail.length).fill(0)];
  });
  return Buffer.concat([wordBuffer(header), ...sprites, ...captions, ...facings]);
};

export { extractEndingRecord };
