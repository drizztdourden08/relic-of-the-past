/* @layer shared-game-data @kind types */
import type { MapCell, MapRun, MapSign } from './map-sign.type';

/** What the game has to have shown in a room before the map may show it. */
type SeenKind = 'chest' | 'floor' | 'light';

/**
 * When a hidden thing may be drawn.
 * `never`: the game never shows it. `doors`: one of these door records, as room and number, is open in the save.
 * `area`: the flag is set in the event byte of that outdoor area. `room`: it is set in the save word of that room.
 * `seen`: the game has shown it to the player once.
 */
type RevealRule =
  | 'never'
  | { doors: readonly (readonly [room: number, door: number])[] }
  | { area: number; flag: number }
  | { room: number; flag: number }
  | { seen: SeenKind; room: number };

type HiddenKind =
  | 'invisible-floor' | 'bomb-wall' | 'dash-wall' | 'exploding-wall' | 'moving-wall' | 'cracked-floor'
  | 'hole' | 'stairs' | 'warp-tile' | 'event';

/** Cells or a place that stay off the map until `shows` holds. `sign` is what the runs become then. */
interface MapHidden {
  kind: HiddenKind;
  shows: RevealRule;
  at?: MapCell;
  to?: number | null;
  sign?: MapSign;
  runs?: readonly MapRun[];
}

export type { HiddenKind, MapHidden, RevealRule, SeenKind };
