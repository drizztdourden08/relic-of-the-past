/* @layer renderer-lib @kind logic */
import { DEFAULT_LAYOUT, layoutById } from '@rotp/hud';
import type { HudLayout } from '@rotp/hud';
import { findImportedLayout } from '../imported-huds';
import { readCustomLayouts } from './read-custom-layouts';

const resolveStoredLayout = async (id: string): Promise<HudLayout> => {
  const builtIn = layoutById(id);
  if (builtIn) return builtIn;
  const imported = await findImportedLayout(id);
  if (imported) return imported;
  const { documents } = await readCustomLayouts();
  return documents.find((doc) => doc.id === id) ?? DEFAULT_LAYOUT;
};

export { resolveStoredLayout };
