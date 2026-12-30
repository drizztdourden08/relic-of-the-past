/* @layer renderer-app @kind logic */
import { readLiveSprites } from '@rotp/game-core';
import type { DevCore, LiveSprite } from '@rotp/game-core';
import type { CheckRecord } from '@rotp/game-data';
import { UNROUTED, worldTile } from '@rotp/navigation';
import type { LiveScreen } from './hand-play.type';
import { GROUND_ITEM_KIND, GROUND_ITEM_SPRITE, PERSON_KIND, SPRITE_REACH_PX } from './screen-checks.constants';
import type { CheckSpot } from './screen-checks.type';
import { shelfSprite } from './shelves/shelf-sprite';

const spriteOf = ({ kind, gameId }: CheckRecord): number | undefined => {
  if (kind === PERSON_KIND) return gameId.spriteType;
  return kind === GROUND_ITEM_KIND ? GROUND_ITEM_SPRITE : undefined;
};

const liveSprite = (core: DevCore, check: CheckRecord): LiveSprite | undefined => {
  const wanted = spriteOf(check);
  return wanted === undefined ? shelfSprite(core, check) : readLiveSprites(core).find(({ type }) => type === wanted);
};

const spriteSpot = (core: DevCore, check: CheckRecord, live: LiveScreen): CheckSpot | null => {
  const sprite = liveSprite(core, check);
  if (!sprite) return null;
  const { screen: { origin }, ground: { field, routes } } = live;
  const { world: position, floor } = sprite;
  const reachable = field.nodes.some((node) => routes.costOf(node) < UNROUTED
    && Math.abs(node.at.x - position.x) <= SPRITE_REACH_PX && Math.abs(node.at.y - position.y) <= SPRITE_REACH_PX);
  return { tile: worldTile(origin, position), position, floor, reachable };
};

export { spriteSpot };
