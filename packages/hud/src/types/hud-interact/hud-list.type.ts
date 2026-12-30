/* @layer shared-types @kind types */
import type { HudWords } from './hud-words.type';

type HudListName =
  | 'items' | 'bottles' | 'medallions' | 'tools' | 'swords' | 'shields' | 'mails' | 'gloves' | 'bows' | 'boomerangs' | 'gear'
  | 'passives' | 'versions' | 'pendants' | 'crystals' | 'dungeon-items' | 'slots' | 'roles' | 'pages' | 'hints'
  | 'sword-parts' | 'basket' | 'map-rooms' | 'map-floors'
  | 'save-files' | 'letters' | 'name-boxes' | 'start-places';

interface HudListSort { id: string; by: string; name?: HudWords; own?: boolean }

interface HudList {
  from: HudListName;
  only?: string[];
  apart?: boolean;
  where?: string;
  sorts?: HudListSort[];
  level?: number;
  max?: number;
}

export type { HudList, HudListName, HudListSort };
