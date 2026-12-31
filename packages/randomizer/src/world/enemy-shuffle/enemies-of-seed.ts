/* @layer shared-game @kind logic */
import { ENEMY_PLACES } from '@rotp/game-data';
import { RIDDLE_ENEMIES, gbaOfSeed } from '../gba';
import { createRng } from '../../rng';
import { drawRange, settingOfPlace, settingOfValues } from '../setting-pattern';
import { AREA_OF_ROOMS, OUTDOORS } from './enemy-areas.constants';
import { ENEMY_WAY, ROOM_WAY, SHARE_STEP } from './enemy-choices.constants';
import { ENEMY_KINDS } from './enemy-kinds.constants';
import { ENEMY_SHUFFLE_BLOCK } from './enemy-shuffle-block.constants';
import { keyHolderOf } from './key-holder-of';
import { swapsOfRoom } from './swaps-of-room';
import type { EnemyRoom } from '@rotp/game-data';
import type { PartialOptionValues } from '../options.type';
import type { EnemyCast, EnemyShuffleShared, SeedEnemies } from './enemy-shuffle.type';

const castOf = ({ kinds, often }: EnemyShuffleShared): EnemyCast => ({
  groupOf: new Map(ENEMY_KINDS.filter(({ id }) => kinds.includes(id)).flatMap(({ group, types }) => types.map((type) => [type, group] as const))),
  often,
});

const withoutTypes = (room: EnemyRoom, kept: readonly number[]): EnemyRoom =>
  ({ ...room, places: room.places.filter(({ type }) => !kept.includes(type)) });

const roomsOf = (): readonly (readonly [number, EnemyRoom])[] => [
  ...Object.entries(ENEMY_PLACES.rooms).map(([room, held]) => [Number(room), held] as const),
  ...Object.entries(ENEMY_PLACES.outdoors).map(([screen, held]) => [OUTDOORS | Number(screen), held] as const),
];

const enemiesOfSeed = (seed: string, values: PartialOptionValues): SeedEnemies | undefined => {
  const setting = settingOfValues(ENEMY_SHUFFLE_BLOCK, values);
  const cast = castOf(setting.common);
  const kept = gbaOfSeed(seed, values)?.riddles === undefined ? [] : RIDDLE_ENEMIES;
  const drawn = roomsOf().flatMap(([place, given]) => {
    const room = withoutTypes(given, kept);
    const area = AREA_OF_ROOMS.get(room.area) ?? '';
    const { way, share, room: roomWay } = settingOfPlace(setting, area);
    if (way !== ENEMY_WAY.fit) return [];
    const own = `${seed}:enemies:${place}`;
    const percent = drawRange(createRng(`${seed}:enemies:${area}`), share, SHARE_STEP);
    const holder = keyHolderOf(own, room, setting.common.keys);
    return [{ place, room, holder, swaps: swapsOfRoom({ seed: own, room, percent, isOneKind: roomWay === ROOM_WAY.one, holder, cast }) }];
  });
  const places = drawn.flatMap(({ place, swaps }) => swaps.map(([entry, type]) => [place, entry, type] as const));
  const keys = drawn.flatMap(({ place, room, holder }) => (holder === undefined || holder === room.key?.[0] ? [] : [[place, holder] as const]));
  return places.length === 0 && keys.length === 0 ? undefined : { places, keys };
};

export { enemiesOfSeed };
