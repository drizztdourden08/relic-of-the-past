/* @layer shared-hud @kind types */
import type { HudListName } from '../types/hud-interact';

interface HudMenuEntry {
  id: string;
  numbers: Record<string, number>;
  texts: Record<string, string>;
  apart?: boolean;
  list?: HudListName;
}

interface HudMenuData {
  lists: Partial<Record<HudListName, HudMenuEntry[]>>;
  numbers: Record<string, number>;
  texts: Record<string, string>;
}

interface HudMenuScope { numbers: Readonly<Record<string, number>>; texts: Readonly<Record<string, string>> }

interface HudWordsReader { language: string; say: (key: string) => string; texts?: Readonly<Record<string, string>> }

export type { HudMenuData, HudMenuEntry, HudMenuScope, HudWordsReader };
