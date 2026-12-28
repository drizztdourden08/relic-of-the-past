/* @layer shared-asset-extraction @kind logic */
import { itemAt } from '../../../checked-read';
import type { GbaRomReader } from '../../../rom/gba-rom';
import {
  ENDING_AREA_TABLE, ENDING_ENTRANCE_BYTES, ENDING_ENTRANCE_TABLE, ENDING_EXIT_BYTES, ENDING_EXIT_TABLE,
  ENDING_FACING_COUNT, ENDING_FACING_SCENE, ENDING_FACING_TABLE,
  ENDING_FIRST_EXIT, ENDING_FIRST_SCENE, ENDING_OVERWORLD_SCENES, ENDING_PLACE_WORDS, ENDING_SCENE_COUNT,
  ENDING_SCENE_WORDS, ENDING_SPRITE_COUNT_TABLE, ENDING_SPRITE_PACK_TABLE, ENDING_SPRITE_PALETTE_TABLE,
  ENDING_SPRITE_X_POINTERS, ENDING_SPRITE_Y_POINTERS, ENDING_WORD_TABLES,
} from './ending-source.constants';
import { extractEndingCaption } from './extract-ending-caption';

const wordsAt = (rom: GbaRomReader, address: number, count: number): number[] =>
  Array.from({ length: count }, (_, index) => rom.romWord(address + index * 2));

const placeWords = (rom: GbaRomReader, scene: number): number[] => {
  if (scene < ENDING_OVERWORLD_SCENES) {
    return wordsAt(rom, ENDING_EXIT_TABLE + (ENDING_FIRST_EXIT + scene) * ENDING_EXIT_BYTES, ENDING_EXIT_BYTES / 2);
  }
  const entrance = rom.romWord(ENDING_AREA_TABLE + (ENDING_FIRST_SCENE + scene) * 2);
  return wordsAt(rom, ENDING_ENTRANCE_TABLE + entrance * ENDING_ENTRANCE_BYTES, ENDING_ENTRANCE_BYTES / 2);
};

const spriteWords = (rom: GbaRomReader, scene: number): number[] => {
  const row = ENDING_FIRST_SCENE + scene;
  const count = rom.romByte(ENDING_SPRITE_COUNT_TABLE + row) + 1;
  const xs = rom.romUint32(ENDING_SPRITE_X_POINTERS + row * 4);
  const ys = rom.romUint32(ENDING_SPRITE_Y_POINTERS + row * 4);
  return Array.from({ length: count }, (_, index) => [rom.romWord(xs + index * 2), rom.romWord(ys + index * 2)]).flat();
};

const sceneWords = (rom: GbaRomReader, scene: number): number[] => {
  const row = ENDING_FIRST_SCENE + scene;
  const place = placeWords(rom, scene);
  return [
    ...place,
    ...new Array<number>(ENDING_PLACE_WORDS - place.length).fill(0),
    ...ENDING_WORD_TABLES.map(table => rom.romWord(table + row * 2)),
    rom.romByte(ENDING_SPRITE_PACK_TABLE + row),
    rom.romByte(ENDING_SPRITE_PALETTE_TABLE + row),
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
  let offset = ENDING_SCENE_COUNT * ENDING_SCENE_WORDS * 2;
  const placed = (blockOf: (scene: number) => Buffer) => scenes.map((scene) => {
    const block = blockOf(scene);
    offset += block.length;
    return { block, at: offset - block.length };
  });
  const sprites = placed(scene => wordBuffer(spriteWords(rom, scene)));
  const captions = placed(scene => extractEndingCaption(rom, scene));
  const facings = placed(scene => facingBytes(rom, scene));
  const header = scenes.flatMap((scene) => {
    const words = sceneWords(rom, scene);
    const sprite = itemAt(sprites, scene, 'Ending sprite places');
    const caption = itemAt(captions, scene, 'Ending caption');
    const facing = itemAt(facings, scene, 'Ending facings');
    const tail = [sprite.block.length / 4, sprite.at, caption.at, caption.block.length, facing.at, facing.block.length];
    return [...words, ...tail, ...new Array<number>(ENDING_SCENE_WORDS - words.length - tail.length).fill(0)];
  });
  return Buffer.concat([wordBuffer(header), ...[...sprites, ...captions, ...facings].map(({ block }) => block)]);
};

export { extractEndingRecord };
