/* @layer shared-game @kind constants */
import { dungeonNameText } from '../display-names/dungeon-name-text';
import { ITEM } from '../item-ids';
import type { SettingPlace } from '../setting-pattern';
import type { PrizePlace } from './dungeon-prizes.type';

const PRIZE_PLACES: readonly PrizePlace[] = [
  { id: 'eastern-palace', dungeon: 'dungeon-003', slot: 'check-122', original: ITEM.greenPendant },
  { id: 'desert-palace', dungeon: 'dungeon-004', slot: 'check-131', original: ITEM.bluePendant },
  { id: 'tower-of-hera', dungeon: 'dungeon-005', slot: 'check-141', original: ITEM.redPendant },
  { id: 'palace-of-darkness', dungeon: 'dungeon-006', slot: 'check-156', original: ITEM.crystal1 },
  { id: 'swamp-palace', dungeon: 'dungeon-007', slot: 'check-167', original: ITEM.crystal2 },
  { id: 'skull-woods', dungeon: 'dungeon-008', slot: 'check-192', original: ITEM.crystal3 },
  { id: 'thieves-town', dungeon: 'dungeon-009', slot: 'check-181', original: ITEM.crystal4 },
  { id: 'ice-palace', dungeon: 'dungeon-010', slot: 'check-203', original: ITEM.crystal5 },
  { id: 'misery-mire', dungeon: 'dungeon-011', slot: 'check-216', original: ITEM.crystal6 },
  { id: 'turtle-rock', dungeon: 'dungeon-012', slot: 'check-232', original: ITEM.crystal7 },
];

const PRIZE_SETTING_PLACES: readonly SettingPlace[] = PRIZE_PLACES.map(({ id, dungeon }) => ({
  id, get label() { return dungeonNameText(dungeon); },
}));

export { PRIZE_PLACES, PRIZE_SETTING_PLACES };
