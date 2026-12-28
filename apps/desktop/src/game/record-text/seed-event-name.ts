/* @layer renderer-app @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { getCheck, getDungeon } from '@rotp/game-data';
import { isSeedArmed } from '@rotp/randomizer';
import { textOf } from '@app/shell/text-bridge';
import { activeNameFor } from './active-name-for';
import { placeName } from './place-name';
import { BOSS_ITEM_EVENTS, SEED_EVENT_TEXTS } from './seed-event-texts.constants';

const bossItemName = (id: string): string | undefined => {
  const { dungeonId } = getCheck(id);
  if (dungeonId === undefined) return undefined;
  return textOf(msg('randomizer-rotp:event.boss-item', { dungeon: placeName(getDungeon(dungeonId)) }));
};

const seedEventName = (id: string): string | undefined => {
  if (!isSeedArmed() || activeNameFor('check', id) !== undefined) return undefined;
  if (BOSS_ITEM_EVENTS.has(id)) return bossItemName(id);
  const text = SEED_EVENT_TEXTS[id];
  return text === undefined ? undefined : textOf(text);
};

export { seedEventName };
