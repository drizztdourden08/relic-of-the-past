/* @layer bridge-wasm @kind constants */
import { CRYSTAL_ITEMS } from '../../world/item-groups';
import { ITEM } from '../../world/item-ids';
import { sageTestOf } from './sage-test-of';
import {
  EASTERN_CHEST, EASTERN_PRIZE, HERA_CHEST, ICE_ROD_CAVE, PALACE_OF_DARKNESS_PRIZE, TURTLE_ROCK_PRIZE, VANILLA_TOWER_COUNT,
} from './guide-places.constants';
import type { GuideTextKey } from '../../receipt-text/guide-lines';
import type { LocationKey } from '../../world/location-key';
import type { Placement } from '../../world/fill/placement.type';
import type { GuideRule, GuideSays } from './guide-messages.type';

const CRYSTALS: ReadonlySet<string> = new Set(CRYSTAL_ITEMS);
const BOWS: ReadonlySet<string> = new Set([ITEM.bow, ITEM.progressiveBow, ITEM.progressiveBowAlt]);
const PEARL: ReadonlySet<string> = new Set([ITEM.moonPearl]);
const ICE_ROD: ReadonlySet<string> = new Set([ITEM.iceRod]);

const unlessAt = (place: LocationKey, told: ReadonlySet<string>, says: GuideTextKey): GuideSays =>
  ({ locations }) => (told.has(locations[place] ?? '') ? undefined : says);

const countsCrystals = ({ stats }: Placement): boolean => stats.storyGates.tower.kind === 'crystals';

const sageThanks: GuideSays = ({ locations, stats }) =>
  (stats.storyGates.sahasrahla === 'easternPalace' && locations[EASTERN_PRIZE] !== ITEM.greenPendant ? 'sageThanks' : undefined);

const GUIDE_RULES: readonly GuideRule[] = [
  { messageId: 311, style: 'maiden', says: unlessAt(TURTLE_ROCK_PRIZE, CRYSTALS, 'maidenGoOn') },
  { messageId: 312, style: 'maiden', says: (placement) => (countsCrystals(placement) ? undefined : 'maidenTower') },
  {
    messageId: 316,
    style: 'maiden',
    says: (placement) => (countsCrystals(placement) && placement.stats.storyGates.tower.count === VANILLA_TOWER_COUNT
      ? undefined : 'maidenTower'),
  },
  { messageId: 51, says: sageTestOf },
  { messageId: 56, says: sageThanks },
  { messageId: 57, says: sageThanks },
  { messageId: 53, style: 'telepathy', says: unlessAt(PALACE_OF_DARKNESS_PRIZE, CRYSTALS, 'sageDarkWorld') },
  { messageId: 54, style: 'telepathy', says: unlessAt(HERA_CHEST, PEARL, 'sagePearl') },
  { messageId: 55, says: unlessAt(ICE_ROD_CAVE, ICE_ROD, 'sageCave') },
  { messageId: 180, style: 'tile', says: unlessAt(EASTERN_CHEST, BOWS, 'tileTreasure') },
  { messageId: 181, style: 'tile', says: unlessAt(HERA_CHEST, PEARL, 'tilePearl') },
  { messageId: 191, style: 'tile', says: unlessAt(TURTLE_ROCK_PRIZE, CRYSTALS, 'tileZelda') },
];

export { GUIDE_RULES };
