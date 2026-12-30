/* @layer bridge-wasm @kind logic */
import { stormDice } from '../storm';
import { DESERT_AREAS, DESERT_SHARE, FIRST_SPECIAL_AREA, LEAF_AREAS, NO_SKY, PEAK_AREAS, STORY_RAIN_ENDS, UNDER_LEAVES, UNDER_SKY } from './showers.constants';
import type { ShowerScene, Sky } from './showers.type';

const isKeptByStory = ({ area, stage, isCovered }: ShowerScene): boolean =>
  isCovered || stage < STORY_RAIN_ENDS || area < 0 || area >= FIRST_SPECIAL_AREA || PEAK_AREAS.has(area);

const landShare = (scene: ShowerScene, shower: number): Sky => {
  if (isKeptByStory(scene)) return NO_SKY;
  if (LEAF_AREAS.has(scene.area)) return UNDER_LEAVES;
  return DESERT_AREAS.has(scene.area) && stormDice(shower, 16) >= DESERT_SHARE ? NO_SKY : UNDER_SKY;
};

export { landShare };
