/* @layer renderer-app @kind logic */
import type { ModuleBucket } from '@drizztdourden08/brock-react';
import { modText } from '@rotp/mods';
import type { FoundMod } from '@rotp/mods';
import { modHubId } from '../run/mod-hub-id';
import { MOD_ICON } from './shell.constants';
import { pageOfRow } from './page-of-row';
import type { PageRow } from './page-row.type';

const hubOfMod = ({ id, manifest: { name }, texts }: FoundMod, rows: readonly PageRow[], language: string): ModuleBucket => {
  const bucket = modHubId(id);
  return {
    bucket: { id: bucket, title: name, icon: MOD_ICON, menu: 'entry' },
    entries: rows.map((row) => ({
      kind: 'page', id: row.page.id, bucket, component: pageOfRow(row),
      meta: { title: modText(texts, language, row.page.title), icon: MOD_ICON, showHeader: true, fill: true, keywords: [name] },
    })),
  };
};

export { hubOfMod };
