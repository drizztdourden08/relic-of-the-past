/* @layer renderer-app @kind logic */
import { defineWidget } from '@drizztdourden08/brock-react';
import type { WidgetDef } from '@drizztdourden08/brock-react';
import { modText } from '@rotp/mods';
import { modPageId } from '../run/mod-page-id';
import { MOD_ICON, MOD_WINDOW_DOCKED, MOD_WINDOW_SIZE } from './shell.constants';
import { pageOfRow } from './page-of-row';
import type { PageRow } from './page-row.type';

const windowOfRow = (row: PageRow, language: string): WidgetDef => defineWidget({
  id: modPageId(row.mod.id, row.page.id),
  label: modText(row.mod.texts, language, row.page.title),
  icon: MOD_ICON,
  padding: 'none',
  defaultSide: 'right',
  defaultDockedSize: MOD_WINDOW_DOCKED,
  defaultFloatingSize: MOD_WINDOW_SIZE,
  popOut: true,
  render: pageOfRow(row),
});

export { windowOfRow };
