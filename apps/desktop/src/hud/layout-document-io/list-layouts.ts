/* @layer renderer-lib @kind logic */
import { BUILT_IN_LAYOUTS } from '@rotp/hud';
import type { HudLayout } from '@rotp/hud';
import { listImportedHuds } from '../imported-huds';
import { readCustomLayouts } from './read-custom-layouts';

const listLayouts = async (): Promise<HudLayout[]> => [
  ...BUILT_IN_LAYOUTS,
  ...(await listImportedHuds()).map((hud) => hud.layout),
  ...(await readCustomLayouts()).documents,
];

export { listLayouts };
