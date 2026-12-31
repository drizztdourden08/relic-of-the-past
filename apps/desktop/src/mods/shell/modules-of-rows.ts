/* @layer renderer-app @kind logic */
import type { RendererModule } from '@drizztdourden08/brock-react';
import type { FoundMod } from '@rotp/mods';
import type { ModRow } from '../mod-rows.type';
import { modHubId } from '../run/mod-hub-id';
import { actionsOfMod } from './actions-of-mod';
import { hubOfMod } from './hub-of-mod';
import type { KnownModule, PageRow } from './page-row.type';
import { windowOfRow } from './window-of-row';

const known = new WeakMap<FoundMod, KnownModule>();

const isPage = (row: ModRow): row is PageRow => row.kind === 'page';

const moduleOf = (mod: FoundMod, rows: readonly PageRow[], language: string): RendererModule => {
  const before = known.get(mod);
  if (before?.language === language) return before.module;
  const pages = rows.filter(({ page }) => page.as === 'page');
  const module: RendererModule = {
    id: modHubId(mod.id),
    buckets: pages.length === 0 ? [] : [hubOfMod(mod, pages, language)],
    widgets: rows.filter(({ page }) => page.as === 'window').map((row) => windowOfRow(row, language)),
    ...actionsOfMod(mod, language),
  };
  known.set(mod, { language, module });
  return module;
};

const modulesOfRows = (rows: readonly ModRow[], language: string): RendererModule[] => {
  const pages = rows.filter(isPage);
  const owners = rows.flatMap((row) => (row.kind === 'page' || row.kind === 'action' ? [row.mod] : []));
  return [...new Set(owners)].map((mod) => moduleOf(mod, pages.filter((row) => row.mod === mod), language));
};

export { modulesOfRows };
