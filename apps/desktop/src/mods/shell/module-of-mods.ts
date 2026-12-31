/* @layer renderer-app @kind logic */
import type { RendererModule } from '@drizztdourden08/brock-react';
import type { ModRow } from '../mod-rows.type';
import { hubsOfRows } from './hubs-of-rows';
import type { PageRow } from './page-row.type';
import { MODS_MODULE_ID } from './shell.constants';

const isPage = (row: ModRow): row is PageRow => row.kind === 'page';

const moduleOfMods = (rows: readonly ModRow[], language: string): RendererModule =>
  ({ id: MODS_MODULE_ID, buckets: hubsOfRows(rows.filter(isPage), language) });

export { moduleOfMods };
