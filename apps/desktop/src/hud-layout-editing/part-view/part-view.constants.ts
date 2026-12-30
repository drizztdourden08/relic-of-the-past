/* @layer renderer-components @kind constants */
import type { GivenInputs } from '@rotp/hud';
import type { PartVisit } from './part-view.type';

const PART_LIST_ID = '@list';
const MENU_STAGE_KEY = 'menu.shell';
const QUICK_STAGE_KEY = 'quick.root';
const FILES_STAGE_KEY = 'files.shell';
const NOTHING_GIVEN: GivenInputs = new Map();
const NO_VISITS: readonly PartVisit[] = [];

export { FILES_STAGE_KEY, MENU_STAGE_KEY, NOTHING_GIVEN, NO_VISITS, PART_LIST_ID, QUICK_STAGE_KEY };
