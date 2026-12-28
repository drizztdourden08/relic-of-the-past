/* @layer shared-storage @kind logic */
import { duplicateSpritePack } from '../sprite-pack/store/duplicate-sprite-pack';
import type { DuplicateInstalled } from './duplicate.type';

const duplicateSprites: DuplicateInstalled = async (files, installedName, basedOn) =>
  ({ name: await duplicateSpritePack(files, installedName, basedOn) });

export { duplicateSprites };
