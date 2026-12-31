/* @layer renderer-app @kind logic */
import type { FoundMod } from '@rotp/mods';
import { SETTINGS_PAGES } from './unknown-settings-page.constants';

const unknownSettingsPage = ({ manifest }: FoundMod): string | null =>
  manifest.adds.settings.find(({ page }) => !SETTINGS_PAGES.has(page))?.page ?? null;

export { unknownSettingsPage };
