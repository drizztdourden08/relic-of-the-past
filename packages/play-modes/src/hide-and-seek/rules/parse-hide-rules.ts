/* @layer package @kind logic */
import {
  ENEMIES, FINDER_POINTS, FOUND_RANGES, HIDER_MOVES, HIDER_POINTS, HIDE_LIMITS, NEXT_HIDERS, PLACE_KINDS,
} from './hide-rules.constants';
import type { HideRules, PlaceKind } from './hide-rules.type';
import { parsePictureRules } from './parse-picture-rules';
import { parseRoundCount } from './parse-round-count';
import { parseTextList } from './parse-text-list';
import type { Limit, ParsedHideRules, Refuse, RuleRefusal } from './refusal.type';
import { choiceAt, flagAt, listAt, numberAt, recordAt, refuseTwice } from './rule-readers';

const parsePlaces = (value: unknown, refuse: Refuse): HideRules['places'] => {
  const { kinds: wanted, regions } = recordAt(value, 'places', refuse);
  const kinds = listAt(wanted, 'places.kinds', { min: 1, max: PLACE_KINDS.length }, refuse)
    .map((kind) => choiceAt(kind, 'places.kinds', PLACE_KINDS, refuse))
    .filter((kind): kind is PlaceKind => kind !== null);
  refuseTwice(kinds, 'places.kinds', refuse);
  return { kinds, regions: regions === null ? null : parseTextList(regions, 'places.regions', HIDE_LIMITS.regions, refuse) };
};

const secondsAt = (value: unknown, field: string, limit: Limit, refuse: Refuse): number | null => (
  value === null ? null : numberAt(value, field, limit, refuse)
);

const readRules = (value: unknown, refuse: Refuse): HideRules => {
  const from = recordAt(value, 'rules', refuse);
  const found = recordAt(from.found, 'found', refuse);
  const points = recordAt(from.points, 'points', refuse);
  const nextHider = choiceAt(from.nextHider, 'nextHider', NEXT_HIDERS, refuse) ?? 'last-finder';
  return {
    nextHider,
    rounds: parseRoundCount(from.rounds, nextHider, refuse),
    hideSeconds: secondsAt(from.hideSeconds, 'hideSeconds', HIDE_LIMITS.hideSeconds, refuse),
    roundSeconds: secondsAt(from.roundSeconds, 'roundSeconds', HIDE_LIMITS.roundSeconds, refuse),
    picture: parsePictureRules(from.picture, refuse),
    found: {
      range: choiceAt(found.range, 'found.range', FOUND_RANGES, refuse) ?? 'near',
      tiles: numberAt(found.tiles, 'found.tiles', HIDE_LIMITS.tiles, refuse),
    },
    hiderMoves: choiceAt(from.hiderMoves, 'hiderMoves', HIDER_MOVES, refuse) ?? 'screen',
    places: parsePlaces(from.places, refuse),
    items: from.items === 'all' ? 'all' : parseTextList(from.items, 'items', HIDE_LIMITS.items, refuse),
    flyInBothWorlds: flagAt(from.flyInBothWorlds, 'flyInBothWorlds', refuse),
    enemies: choiceAt(from.enemies, 'enemies', ENEMIES, refuse) ?? 'none',
    seekersSeeEachOther: flagAt(from.seekersSeeEachOther, 'seekersSeeEachOther', refuse),
    points: {
      finders: choiceAt(points.finders, 'points.finders', FINDER_POINTS, refuse) ?? 'place',
      hider: choiceAt(points.hider, 'points.hider', HIDER_POINTS, refuse) ?? 'minutes',
    },
  };
};

const parseHideRules = (value: unknown): ParsedHideRules => {
  const refusals: RuleRefusal[] = [];
  const rules = readRules(value, (field, reason, limit) => { refusals.push(limit ? { field, reason, limit } : { field, reason }); });
  return refusals.length === 0 ? { ok: true, rules } : { ok: false, refusals };
};

export { parseHideRules };
