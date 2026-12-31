/* @layer renderer-app @kind logic */
import type { FoundMod } from '@rotp/mods';
import type { ModRow } from './mod-rows.type';

const rowsOfMod = (mod: FoundMod): ModRow[] => [
  ...mod.manifest.adds.settings.map((setting): ModRow => ({ id: `setting:${setting.key}`, kind: 'setting', mod, setting })),
  ...mod.manifest.adds.pages.map((page): ModRow => ({ id: `page:${page.id}`, kind: 'page', mod, page })),
  ...mod.manifest.adds.actions.map((action): ModRow => ({ id: `action:${action.id}`, kind: 'action', mod, action })),
];

export { rowsOfMod };
