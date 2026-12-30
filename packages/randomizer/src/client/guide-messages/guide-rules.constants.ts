/* @layer bridge-wasm @kind constants */
import { VANILLA_MEDALLIONS } from '../../world/item-groups';
import { ITEM } from '../../world/item-ids';
import { pendantPrizesOf } from './pendant-prizes-of';
import { sageTestOf } from './sage-test-of';
import {
  DESERT_PRIZE, EASTERN_CHEST, EASTERN_PRIZE, FLUTE_SPOT, HERA_CHEST, ICE_ROD_CAVE, KING_ZORA, LIBRARY, PALACE_OF_DARKNESS_PRIZE,
  PEDESTAL, TURTLE_ROCK_PRIZE, VANILLA_TOWER_COUNT,
} from './guide-places.constants';
import { TOLD } from './told-items.constants';
import { unlessAt } from './unless-at';
import { unlessPedestalTells } from './unless-pedestal-tells';
import type { Placement } from '../../world/fill/placement.type';
import type { GuideRule, GuideSays } from './guide-messages.type';

const countsCrystals = ({ stats }: Placement): boolean => stats.storyGates.tower.kind === 'crystals';

const towerUnlessCrystals: GuideSays = (placement) => (countsCrystals(placement) ? undefined : 'maidenTower');

const sageThanks: GuideSays = ({ locations, stats }) =>
  (stats.storyGates.sahasrahla === 'easternPalace' && locations[EASTERN_PRIZE] !== ITEM.greenPendant ? 'sageThanks' : undefined);

const swampGossip: GuideSays = ({ medallions, hideMedallionSigns }) => {
  if (medallions.mire === 'open') return 'gossipSwampOpen';
  if (hideMedallionSigns === true) return 'gossipSwampSecret';
  return medallions.mire === VANILLA_MEDALLIONS.mire ? undefined : 'gossipSwamp';
};

const GUIDE_RULES: readonly GuideRule[] = [
  { messageId: 306, style: 'maiden', says: towerUnlessCrystals },
  { messageId: 311, style: 'maiden', says: unlessAt(TURTLE_ROCK_PRIZE, TOLD.crystals, 'maidenGoOn') },
  { messageId: 312, style: 'maiden', says: towerUnlessCrystals },
  {
    messageId: 316,
    style: 'maiden',
    says: (placement) => (countsCrystals(placement) && placement.stats.storyGates.tower.count === VANILLA_TOWER_COUNT
      ? undefined : 'maidenTower'),
  },
  { messageId: 51, says: sageTestOf, tells: pendantPrizesOf },
  { messageId: 56, says: sageThanks },
  { messageId: 57, says: sageThanks },
  { messageId: 53, style: 'telepathy', says: unlessAt(PALACE_OF_DARKNESS_PRIZE, TOLD.crystals, 'sageDarkWorld') },
  { messageId: 54, style: 'telepathy', says: unlessAt(HERA_CHEST, TOLD.pearl, 'sagePearl') },
  { messageId: 55, says: unlessAt(ICE_ROD_CAVE, TOLD.iceRod, 'sageCave') },
  { messageId: 26, says: unlessPedestalTells('pedestalAwaits') },
  { messageId: 48, says: unlessPedestalTells('pedestalAwaits') },
  { messageId: 183, says: unlessPedestalTells('pedestalStone') },
  { messageId: 91, says: unlessPedestalTells('lastPendant') },
  { messageId: 131, says: unlessPedestalTells('lastPendant') },
  { messageId: 294, says: unlessPedestalTells('aginahPendants') },
  { messageId: 293, says: unlessAt(LIBRARY, TOLD.book, 'aginahBook') },
  { messageId: 297, says: unlessAt(DESERT_PRIZE, TOLD.bluePendant, 'aginahTrials') },
  { messageId: 44, says: unlessAt(PEDESTAL, TOLD.swords, 'villageLegend') },
  { messageId: 158, says: unlessAt(HERA_CHEST, TOLD.pearl, 'oldManPearl') },
  { messageId: 349, says: unlessAt(HERA_CHEST, TOLD.pearl, 'bullyPearl') },
  { messageId: 229, says: unlessAt(FLUTE_SPOT, TOLD.flutes, 'stumpyFlute') },
  { messageId: 386, says: unlessAt(KING_ZORA, TOLD.flippers, 'neighbourZora') },
  { messageId: 259, says: swampGossip },
  { messageId: 239, style: 'fortune', says: unlessAt(HERA_CHEST, TOLD.pearl, 'fortuneTower') },
  { messageId: 180, style: 'tile', says: unlessAt(EASTERN_CHEST, TOLD.bows, 'tileTreasure') },
  { messageId: 181, style: 'tile', says: unlessAt(HERA_CHEST, TOLD.pearl, 'tilePearl') },
  { messageId: 191, style: 'tile', says: unlessAt(TURTLE_ROCK_PRIZE, TOLD.crystals, 'tileZelda') },
];

export { GUIDE_RULES };
