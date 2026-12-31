/* @layer renderer-app @kind logic */
import { readGameState, readLiveSprites } from '@rotp/game-core';
import type { DevCore, Point } from '@rotp/game-core';
import { HEALTH_PER_HEART } from './link-bytes.constants';
import { NEAREST_COUNT } from './play-turn.constants';
import { bossFight } from './fight/boss-fight';
import { heldBy } from './held-by';
import { readLiveScreen } from './read-live-screen';
import { spriteName } from './sprite-name';
import { statusValue } from './status-value';

const nearest = <Thing>(things: readonly Thing[], at: (thing: Thing) => Point, link: Point): Thing[] => {
  const gap = (thing: Thing): number => Math.hypot(at(thing).x - link.x, at(thing).y - link.y);
  return [...things].sort((one, other) => gap(one) - gap(other)).slice(0, NEAREST_COUNT);
};

const spritesNear = (core: DevCore, link: Point): unknown[] =>
  nearest(readLiveSprites(core), (sprite) => sprite.world, link)
    .map(({ type, world, health, hostile }) => [spriteName(type) ?? type, world.x, world.y, health, ...(hostile ? ['hostile'] : [])]);

const exitsNear = (core: DevCore, link: Point): unknown => {
  try {
    const { quarters } = readLiveScreen(core);
    const loaded = quarters.map(({ screen }) => screen.screenIndex);
    const exits = quarters.flatMap(({ screen }) => screen.exits)
      .filter(({ origin, target }) => origin !== 'ow-border' || target === null || target.overworld === null || !loaded.includes(target.overworld));
    return nearest(exits, (exit) => exit.position, link)
      .map(({ id, position, state }) => [id, position.x, position.y, state]);
  } catch (error) {
    return error instanceof Error ? error.message : String(error);
  }
};

const turnState = (core: DevCore): Record<string, unknown> => {
  const { screenId, screenName, position, facing, dialogueOpen, health, maxHealth, birdMap } = readGameState(core);
  const held = heldBy(core);
  const boss = bossFight(core);
  const link = position.world;
  return {
    screen: [screenId, screenName],
    link: [link.x, link.y],
    facing,
    hearts: `${health / HEALTH_PER_HEART}/${maxHealth / HEALTH_PER_HEART}`,
    magic: statusValue(core, 'magic'),
    rupees: statusValue(core, 'rupees'),
    dialogue: dialogueOpen,
    ...(held ? { heldBy: held } : {}),
    ...(birdMap ? { birdMap: `${birdMap.world} ${birdMap.selected}` } : {}),
    ...(boss ? { boss: { name: boss.boss, phase: boss.phase, phases: boss.phases, hitsLeft: boss.hitsLeft, note: boss.note } } : {}),
    sprites: spritesNear(core, link),
    exits: exitsNear(core, link),
  };
};

export { turnState };
