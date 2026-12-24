/* @layer shared-hud @kind types */
import type { HudListName } from '../../types/hud-interact';
import type { HudMenuEntry } from '../menu-data.type';
import type { MenuMoment } from '../moment.type';

interface QuickEntry { list: HudListName; entry: HudMenuEntry }

interface QuickSought { entry: string | null; list?: HudListName | null }

interface QuickMoment { entries: QuickEntry[]; held: QuickEntry | null; moment: MenuMoment }

export type { QuickEntry, QuickMoment, QuickSought };
