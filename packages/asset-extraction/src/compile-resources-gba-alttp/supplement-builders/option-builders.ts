/* @layer shared-asset-extraction @kind logic */
import { extractItemPictures, extractOptionTones } from '../../sources/gba-alttp';
import type { SupplementBuilders, SupplementContext } from './supplement-builders.type';

const optionBuilders = ({ assets, rom }: SupplementContext): SupplementBuilders => ({
  kGbaAlttpOptionTones: () => assets.addPacked('kGbaAlttpOptionTones', extractOptionTones(rom)),
  kGbaAlttpItemPictures: () => assets.addUint8('kGbaAlttpItemPictures', [...extractItemPictures(rom)]),
});

export { optionBuilders };
