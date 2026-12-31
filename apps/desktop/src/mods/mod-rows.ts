/* @layer renderer-app @kind logic */
import { createOwnedRegistry } from '@rotp/mods';
import type { ModRow } from './mod-rows.type';
import { APP_OWNER } from './mod-rows.constants';
import { ownRows } from './own/own-rows';

const modRows = createOwnedRegistry<ModRow>();

modRows.add(APP_OWNER, ownRows);

export { modRows };
