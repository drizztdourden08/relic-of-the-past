/* @layer renderer-app @kind logic */
import { MOD_SETTINGS_PAGES } from '@rotp/mods';
import type { FoundMod } from '@rotp/mods';

const unknownSettingsPage = ({ manifest }: FoundMod): string | null =>
  manifest.adds.settings.find(({ page }) => !MOD_SETTINGS_PAGES.has(page))?.page ?? null;

export { unknownSettingsPage };
