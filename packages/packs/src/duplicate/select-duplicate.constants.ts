/* @layer shared-storage @kind constants */
import type { StoreKind } from '@rotp/hub-contracts';
import { duplicateHud } from './duplicate-hud';
import { duplicateLanguage } from './duplicate-language';
import { duplicateNames } from './duplicate-names';
import { duplicateMsu } from './duplicate-msu';
import { duplicateSprite } from './duplicate-sprite';
import { duplicateSprites } from './duplicate-sprites';
import type { DuplicateInstalled } from './duplicate.type';

const DUPLICATES: Record<StoreKind, DuplicateInstalled> = {
  music: duplicateMsu,
  language: duplicateLanguage,
  names: duplicateNames,
  character: duplicateSprite,
  hud: duplicateHud,
  sprites: duplicateSprites,
};

export { DUPLICATES };
