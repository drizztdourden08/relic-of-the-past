/* @layer renderer-app @kind logic */
import { readGameState, readLiveSprites, statusGet } from '@rotp/game-core';
import type { DevCore, Point } from '@rotp/game-core';
import { HEALTH_PER_HEART } from './link-bytes.constants';
import { NEAREST_COUNT } from './play-turn.constants';
import { readLiveScreen } from './read-live-screen';
import { spriteName } from './sprite-name';

const statusValue = (core: DevCore, name: string): number | null => {
  const outcome = statusGet(core, name);
  return outcome.ok ? outcome.values[0]?.value ?? null : null;
};

const nearest = <Thing>(things: readonly Thing[], at: (thing: Thing) => Point, link: Point): Thing[] => {
  const gap = (thing: Thing): number => Math.hypot(at(thing).x - link.x, at(thing).y - link.y);
  return [...things].sort((one, other) => gap(one) - gap(other)).slice(0, NEAREST_COUNT);
};

const spritesNear = (core: DevCore, link: Point): unknown[] =>
  nearest(readLiveSprites(core), (sprite) => sprite.world, link)
    .map(({ type, world, health, hostile }) => [spriteName(type) ?? type, world.x, world.y, health, ...(hostile ? ['hostile'] : [])]);

const exitsNear = (core: DevCore, link: Point): unknown => {
  try {
    const exits = readLiveScreen(core).quarters.flatMap(({ screen }) => screen.exits);
    return nearest(exits, (exit) => exit.position, link)
      .map(({ id, position, state }) => [id, position.x, position.y, state]);
  } catch (error) {
    return error instanceof Error ? error.message : String(error);
  }
};

const turnState = (core: DevCore): Record<string, unknown> => {
  const { screenId, screenName, position, facing, dialogueOpen, health, maxHealth } = readGameState(core);
  const link = position.world;
  return {
    screen: [screenId, screenName],
    link: [link.x, link.y],
    facing,
    hearts: `${health / HEALTH_PER_HEART}/${maxHealth / HEALTH_PER_HEART}`,
    magic: statusValue(core, 'magic'),
    rupees: statusValue(core, 'rupees'),
    dialogue: dialogueOpen,
    sprites: spritesNear(core, link),
    exits: exitsNear(core, link),
  };
};

export { turnState };
