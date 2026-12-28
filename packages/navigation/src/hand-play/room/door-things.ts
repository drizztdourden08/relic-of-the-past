/* @layer bridge-wasm @kind logic */
import type { WalkField, WalkFloor } from '@rotp/game-core';
import type { SimDoor } from '../../simulation/types/interactable.type';
import { doorFront } from '../exits/door-front';
import { CRACKED_DOOR_TYPE, CURTAIN_DOOR_TYPE } from '../exits/exits.constants';
import { isDoorShut } from '../exits/is-door-shut';
import { isOuterDoor } from '../exits/is-outer-door';
import { DOOR_SPAN } from '../hand-play.constants';
import type { TileThing } from '../obstacles/obstacles.type';
import { tilePixel } from '../tile-pixel';
import { doorOpener } from './door-opener';
import type { RoomFacts } from './room.type';

const FLOORS: readonly WalkFloor[] = [0, 1];
const OUTER_DEPTH = 7;
const INNER_FROM = 20;
const INNER_DEPTH = 24;

const DOOR_WORDS: Readonly<Record<SimDoor['kind'], string>> = {
  'normal': 'shut door', 'small-key': 'small-key door', 'big-key': 'big-key door', 'bombable': 'bombable wall', 'shutter': 'shutter',
  'switch': 'switch door', 'trap': 'trap door',
};

const DOOR_ITEMS: Readonly<Partial<Record<SimDoor['kind'], string>>> = {
  'small-key': 'small key', 'big-key': 'big key', 'bombable': 'Bombs',
};

const wordsOf = ({ kind, nativeType }: SimDoor): { kind: string; needs: string | null } => {
  if (nativeType === CURTAIN_DOOR_TYPE) return { kind: 'curtain', needs: 'sword' };
  const known = nativeType === CRACKED_DOOR_TYPE ? 'bombable' : kind;
  return { kind: DOOR_WORDS[known], needs: DOOR_ITEMS[known] ?? null };
};

const hasFor = (needs: string | null, facts: RoomFacts | null): boolean | null => {
  if (!facts) return null;
  if (needs === 'small key') return facts.smallKeys > 0;
  if (needs === 'big key') return facts.hasBigKey;
  if (needs === 'Bombs') return facts.hasBombs;
  return needs === 'sword' ? facts.hasSword : null;
};

const doorThings = (field: WalkField, doors: readonly SimDoor[], facts: RoomFacts | null): TileThing[] =>
  doors.filter((door) => isDoorShut(field, door)).flatMap((door) => {
    const { axis, along, depth, tile } = doorFront(door);
    const isOuter = isOuterDoor(door);
    const from = isOuter ? Math.max(0, depth - DOOR_SPAN) : INNER_FROM;
    const deep = isOuter ? OUTER_DEPTH + DOOR_SPAN : INNER_DEPTH;
    const place = axis === 'col'
      ? { tile: { row: from, col: along }, rows: deep, cols: DOOR_SPAN }
      : { tile: { row: along, col: from }, rows: DOOR_SPAN, cols: deep };
    const words = wordsOf(door);
    const blocker = { ...words, has: hasFor(words.needs, facts), position: tilePixel(field.origin, tile), opens: doorOpener(door, facts) };
    return FLOORS.map((floor) => ({ floor, ...place, blocker }));
  });

export { doorThings };
