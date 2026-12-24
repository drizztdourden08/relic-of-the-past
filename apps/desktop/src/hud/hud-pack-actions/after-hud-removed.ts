/* @layer renderer-lib @kind logic */
import { DEFAULT_LAYOUT } from '@rotp/hud';
import type { InstalledHudPack } from '@rotp/packs';
import { useHudLayoutStore } from '@app/stores/hud-layout-store';
import { dropGlyphUrls } from '../custom-glyph-store';
import { glyphPackOfSet } from '../imported-huds';
import { reloadSchemes } from './reload-schemes';

const afterHudRemoved = async (hud: InstalledHudPack): Promise<void> => {
  const live = useHudLayoutStore.getState();
  if (live.layoutId === hud.summary.layoutId) live.setLayout(DEFAULT_LAYOUT);
  await reloadSchemes();
  dropGlyphUrls(hud.glyphSets.map(glyphPackOfSet));
};

export { afterHudRemoved };
