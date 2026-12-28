/* @layer shared-types @kind types */
type HudListName =
  | 'items' | 'bottles' | 'medallions' | 'swords' | 'shields' | 'mails' | 'gloves' | 'bows' | 'gear' | 'passives'
  | 'pendants' | 'crystals' | 'sword-parts' | 'basket' | 'dungeon-items' | 'slots' | 'pages' | 'hints';

interface HudListSort { id: string; by: string }

interface HudList {
  from: HudListName;
  only?: string[];
  where?: string;
  sorts?: HudListSort[];
  level?: number;
  max?: number;
}

export type { HudList, HudListName, HudListSort };
