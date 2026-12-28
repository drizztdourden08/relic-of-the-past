/* @layer bridge-wasm @kind logic */
import { getActorByGameId } from '@rotp/game-data';
import { devMemory } from '../dev-memory';
import type { DevCore } from '../dev-tools.type';
import {
  ALIVE_STATES, BOSS_SPRITE_TYPES, BUMP_DAMAGE_MASK, DROP_KINDS, HARMFUL_FLAG5, HIGH_BYTE_SHIFT, IMMUNE_FLAG3,
  LOWER_FLOOR_BIT, SIGN_SHIFT, SPRITE_RAM, SPRITE_SLOTS,
} from './live-sprites.constants';
import type { LiveSprite } from './live-sprites.type';
import type { SpriteTable } from './read-live-sprites.type';

const readTable = (core: DevCore): SpriteTable => {
  const column = (address: number): Uint8Array => devMemory.readRange(core, 'ram', address, SPRITE_SLOTS);
  return Object.fromEntries(
    Object.entries(SPRITE_RAM).map(([name, address]) => [name, column(address)]),
  ) as SpriteTable;
};

const spriteAt = (table: SpriteTable, slot: number): LiveSprite => {
  const byte = (name: keyof SpriteTable): number => table[name][slot] ?? 0;
  const type = byte('type');
  const state = byte('state');
  const isAlive = ALIVE_STATES.includes(state) && DROP_KINDS[type] === undefined;
  const harmful = (byte('bumpDamage') & BUMP_DAMAGE_MASK) !== 0 || (byte('flags5') & HARMFUL_FLAG5) !== 0;
  return {
    slot,
    type,
    subtype: byte('subtype'),
    state,
    world: { x: byte('xLow') | (byte('xHigh') << HIGH_BYTE_SHIFT), y: byte('yLow') | (byte('yHigh') << HIGH_BYTE_SHIFT) },
    height: (byte('height') << SIGN_SHIFT) >> SIGN_SHIFT,
    health: byte('health'),
    floor: (byte('floor') & LOWER_FLOOR_BIT) === 0 ? 'upper' : 'lower',
    hostile: isAlive && harmful,
    asleep: isAlive && !harmful && getActorByGameId({ spriteType: type })?.kind === 'enemy',
    immune: (byte('flags3') & IMMUNE_FLAG3) !== 0,
    boss: BOSS_SPRITE_TYPES.includes(type),
    drop: DROP_KINDS[type] ?? null,
    timer: byte('timer'),
  };
};

const readLiveSprites = (core: DevCore): LiveSprite[] => {
  const table = readTable(core);
  return Array.from({ length: SPRITE_SLOTS }, (_unused, slot) => spriteAt(table, slot))
    .filter((sprite) => sprite.state !== 0);
};

export { readLiveSprites };
