/* @layer shared-game-data @kind types */
import type { MapCell, MapRun, MapSign } from './map-sign.type';

type SeenKind = 'chest' | 'floor' | 'light';

type RevealRule =
  | 'never'
  | { doors: readonly (readonly [room: number, door: number])[] }
  | { area: number; flag: number }
  | { room: number; flag: number }
  | { seen: SeenKind; room: number };

type HiddenKind =
  | 'invisible-floor' | 'bomb-wall' | 'dash-wall' | 'exploding-wall' | 'moving-wall' | 'cracked-floor'
  | 'hole' | 'stairs' | 'warp-tile' | 'event';

interface MapHidden {
  kind: HiddenKind;
  shows: RevealRule;
  at?: MapCell;
  to?: number | null;
  sign?: MapSign;
  runs?: readonly MapRun[];
}

export type { HiddenKind, MapHidden, RevealRule, SeenKind };
