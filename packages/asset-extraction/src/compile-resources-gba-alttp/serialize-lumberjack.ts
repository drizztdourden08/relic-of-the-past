/* @layer shared-asset-extraction @kind logic */
import type { GbaLumberjack } from '../sources/gba-alttp';
import { LUMBERJACK_CARVING_COUNT, LUMBERJACK_SWORD_LEVELS, LUMBERJACK_TEXT_COUNT } from './quest-records.constants';

const wordBytes = (value: number): number[] => [value & 0xff, (value >>> 8) & 0xff];

const serializeLumberjack = (lumberjack: GbaLumberjack): number[] => {
  const texts = [...lumberjack.texts, lumberjack.technique.learnedText];
  const fixed = lumberjack.carvingRiddles.length === LUMBERJACK_CARVING_COUNT
    && lumberjack.technique.graphics.length === LUMBERJACK_SWORD_LEVELS
    && texts.length === LUMBERJACK_TEXT_COUNT;
  if (!fixed) throw new Error('The lumberjack record does not have the shape the core reads');
  return [
    lumberjack.entityType,
    ...lumberjack.properties,
    lumberjack.xNudge,
    lumberjack.parts.length,
    lumberjack.catchCooldown,
    lumberjack.basketCarrier,
    lumberjack.techniqueCarrier,
    ...wordBytes(lumberjack.room),
    ...lumberjack.carvingRiddles,
    ...lumberjack.technique.graphics,
    ...texts.flatMap(wordBytes),
    ...lumberjack.parts.flatMap(part => [part.x & 0xff, part.y & 0xff, ...wordBytes(part.charFlags), part.size]),
  ];
};

export { serializeLumberjack };
