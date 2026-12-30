/* @layer renderer-lib @kind logic */
import { pathHasSprite, readPathRoomSecret } from '@rotp/game-core';
import type { EmscriptenModule } from '@rotp/game-core';
import { all } from '@rotp/game-data';
import type { CheckRecord } from '@rotp/game-data';
import type { HiddenWay } from '@rotp/navigation';
import { potsNow } from '@app/game/pots';
import { getCompletedChecks } from '@app/game/tracker';
import { HEART_SPRITE, KEY_SPRITES, PLACE_WAYS, TAG_WAYS } from './goal-secret.constants';

const chestSecret = (core: EmscriptenModule, { gameId }: CheckRecord): HiddenWay | null => {
  const room = readPathRoomSecret(core);
  if (room === null || gameId.chestIndex === undefined || room.chests.has(gameId.chestIndex)) return null;
  return room.tags.map((tag) => TAG_WAYS[tag]).find((way) => way !== undefined) ?? 'some';
};

const keySecret = (core: EmscriptenModule, { id }: CheckRecord): HiddenWay | null => {
  if (KEY_SPRITES.some((type) => pathHasSprite(core, type))) return null;
  return id in potsNow.spots() ? 'pot' : 'enemy';
};

const isBossBeaten = ({ regionId }: CheckRecord): boolean =>
  all('check').some(({ id, kind, regionId: at }) => kind === 'boss' && at === regionId && getCompletedChecks().has(id));

const goalSecret = (core: EmscriptenModule, target: string): HiddenWay | null => {
  const check = all('check').find(({ id }) => id === target);
  if (!check) return null;
  if (check.kind === 'chest') return chestSecret(core, check);
  if (check.kind === 'keyDrop') return keySecret(core, check);
  if (check.kind === 'boss') return pathHasSprite(core, HEART_SPRITE) ? null : 'boss';
  if (check.kind === 'prize') return isBossBeaten(check) ? null : 'boss';
  return PLACE_WAYS[target] ?? null;
};

export { goalSecret };
