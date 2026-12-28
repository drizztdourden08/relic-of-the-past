/* @layer shared-asset-extraction @kind logic */
import type { RomData } from '../../rom/rom-types';
import { readWordRegion } from '../read-word-region';
import type { ScreenPayload } from '../screen-payload.type';
import { hasUsHudLayout } from './has-us-hud-layout';
import { HUD_LIFE_ROW, US_HUD_LIFE_ROW } from './patched-hud.constants';

const withUsHud = (screens: ScreenPayload): ScreenPayload => ({
  ...screens,
  sheets: [],
  pauseText: { ...screens.pauseText, dungeonItems: new Uint16Array(0) },
});

const withWholeHud = (rom: RomData, screens: ScreenPayload): ScreenPayload => {
  if (!hasUsHudLayout(rom)) return withUsHud(screens);
  const hudLifeRow = readWordRegion(rom, HUD_LIFE_ROW);
  const isUsLifeRow = hudLifeRow.every((word, at) => word === US_HUD_LIFE_ROW[at]);
  return isUsLifeRow ? screens : { ...screens, hudLifeRow };
};

export { withWholeHud };
