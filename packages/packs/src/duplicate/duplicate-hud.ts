/* @layer shared-storage @kind logic */
import { duplicateHudPack } from '../hud-pack/store/duplicate-hud-pack';
import type { DuplicateInstalled } from './duplicate.type';

const duplicateHud: DuplicateInstalled = async (files, installedName, basedOn) =>
  ({ name: await duplicateHudPack(files, installedName, basedOn) });

export { duplicateHud };
