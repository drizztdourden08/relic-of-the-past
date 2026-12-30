/* @layer shared-game @kind logic */
import { ENEMY_GROUND, ENEMY_PLACES } from '@rotp/game-data';
import { fallsToAnyWeapon } from './falls-to-any-weapon';
import { keepsItsKey } from './keeps-its-key';
import { standsOn } from './stands-on';
import type { EnemyPlace } from '@rotp/game-data';
import type { EnemyRoomDraw } from './enemy-shuffle.type';

const othersFor = ({ room, holder, cast }: EnemyRoomDraw, { entry, type: own, ground = ENEMY_GROUND.any }: EnemyPlace): readonly number[] => {
  const isHolder = entry === holder;
  const mustFall = room.clear === true || isHolder;
  return (ENEMY_PLACES.sets[room.set] ?? []).filter((type) => type !== own && cast.groupOf.has(type)
    && standsOn(type, ground) && (!mustFall || fallsToAnyWeapon(type, own)) && (!isHolder || keepsItsKey(type)));
};

export { othersFor };
