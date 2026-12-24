/* @layer bridge-wasm @kind constants */
import { all } from '@rotp/game-data';
import type { FollowerEvent } from './linked-rule.type';

const FOLLOWER_EVENTS: ReadonlyMap<number, FollowerEvent> = new Map(all('check').flatMap(({ id, now, gameId }) => (
  now === undefined || !('followerEq' in now) || gameId.eventBit === undefined
    ? []
    : [[now.followerEq, { checkId: id, eventBit: gameId.eventBit }] as const]
)));

export { FOLLOWER_EVENTS };
