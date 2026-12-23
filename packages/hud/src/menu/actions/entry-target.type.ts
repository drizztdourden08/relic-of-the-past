/* @layer shared-hud @kind types */
import type { HudListName } from '../../types/hud-interact';
import type { HudMenuEntry } from '../menu-data.type';

interface EntryTarget { list: HudListName; entry: HudMenuEntry }

export type { EntryTarget };
