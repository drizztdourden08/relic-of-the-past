/* @layer shared-game @kind constants */
import { ITEM } from '../../../item-ids';
import { allOf, hasItem, hasKeys } from '../../combinators';
import { bombs } from '../../helper-rules';
import type { Rule } from '../../../world.type';

const BOOTS = hasItem(ITEM.pegasusBoots);

const BOOTS_AS_LINK = allOf(BOOTS, hasItem(ITEM.moonPearl));

const BOOTS_THEN_MIRROR = allOf(BOOTS_AS_LINK, hasItem(ITEM.magicMirror));

const BOOTS_AND_EVERY_KEY = allOf(BOOTS_AS_LINK, hasKeys(ITEM.smallKeyTurtleRock, 6));

const PASSAGE_NEEDS: Readonly<Record<string, Rule>> = {
  'Kakariko Cliff Clip to Maze Race': BOOTS,
  'Kakariko Cliff Clip to Desert Ledge': BOOTS,
  'Cave 45 Ledge Clip': BOOTS,
  'Bombos Tablet Ledge Clip': BOOTS,
  'Death Mountain Return Ledge Clip': BOOTS,
  'Death Mountain (Top) Clip': BOOTS,
  'East Death Mountain Sky Clip': BOOTS,
  'Fairy Ascension Ledge Clip': BOOTS,
  'Spectacle Rock Clip': BOOTS,
  'Floating Island Clip': BOOTS,
  'Bumper Cave Ledge Clip': BOOTS_AS_LINK,
  'Turtle Rock Ledge Clip to Mimic Cave': BOOTS_THEN_MIRROR,
  'Turtle Rock Ledge Clip to Spiral Cave': BOOTS_THEN_MIRROR,
  'Isolated Ledge Clip to Fairy Ascension': BOOTS_THEN_MIRROR,
  'Turtle Rock Ledge Clip': BOOTS_AND_EVERY_KEY,
  'Isolated Ledge Clip': BOOTS_AND_EVERY_KEY,
  'Dark Death Mountain Descent (West)': BOOTS_AS_LINK,
  'Dark Death Mountain Descent (East)': BOOTS_AS_LINK,
  'Screen Edge to Hookshot Cave Back Entrance': BOOTS_AS_LINK,
  'Super Bunny Swim to Lake Hylia Island': allOf(hasItem(ITEM.magicMirror), hasItem(ITEM.flippers)),
  'Misery Mire Wall Clip to Tower of Hera': allOf(BOOTS_AS_LINK, bombs()),
};

export { PASSAGE_NEEDS };
