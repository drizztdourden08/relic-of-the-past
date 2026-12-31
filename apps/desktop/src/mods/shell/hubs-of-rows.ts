/* @layer renderer-app @kind logic */
import type { ModuleBucket } from '@drizztdourden08/brock-react';
import { modText } from '@rotp/mods';
import type { FoundMod } from '@rotp/mods';
import { modHubId } from '../run/mod-hub-id';
import { MOD_ICON } from './shell.constants';
import { pageOfRow } from './page-of-row';
import type { PageRow } from './page-row.type';
import { tabName } from './tab-name';

const hubOf = (mod: FoundMod, rows: readonly PageRow[], language: string): ModuleBucket => {
  const bucket = modHubId(mod.id);
  return {
    bucket: { id: bucket, title: tabName(mod.manifest.name), icon: MOD_ICON, menu: 'entry' },
    entries: rows.map((row) => ({
      kind: 'page', id: row.page.id, bucket, component: pageOfRow(row),
      meta: { title: modText(mod.texts, language, row.page.title), icon: MOD_ICON, showHeader: true, fill: true, keywords: [mod.manifest.name] },
    })),
  };
};

const hubsOfRows = (rows: readonly PageRow[], language: string): ModuleBucket[] => {
  const pages = rows.filter(({ page }) => page.as === 'page');
  return [...new Set(pages.map(({ mod }) => mod))].map((mod) => hubOf(mod, pages.filter((row) => row.mod === mod), language));
};

export { hubsOfRows };
