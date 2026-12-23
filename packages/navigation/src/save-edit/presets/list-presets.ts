/* @layer bridge-wasm @kind logic */
import { all, getRegion } from '@rotp/game-data';
import type { CheckRecord, DungeonRecord } from '@rotp/game-data';
import { LOADOUT_NAME_KEY, PRESET_NAME_KEY } from './presets.constants';
import type { LoadoutId, PresetGroup, SavePreset } from './preset.type';

const groupOfDungeon = ({ regionIds }: DungeonRecord): PresetGroup => {
  const [first] = regionIds;
  return first !== undefined && getRegion(first).world === 'dark' ? 'dark' : 'light';
};

const dungeonPresets = (dungeon: DungeonRecord): SavePreset[] => {
  const group = groupOfDungeon(dungeon);
  return (['dungeon-ready', 'dungeon-done'] as const).map((kind) => ({
    id: `${kind}:${dungeon.id}`, target: { kind, dungeonId: dungeon.id }, group, nameKey: PRESET_NAME_KEY[kind],
  }));
};

const isStoryPoint = ({ kind, eventGroup, statusOnly }: CheckRecord): boolean => (
  kind === 'event' && (eventGroup ?? 'story') === 'story' && statusOnly !== true
);

const eventPreset = ({ id }: CheckRecord): SavePreset => ({
  id: `event-ready:${id}`, target: { kind: 'event-ready', checkId: id }, group: 'story', nameKey: PRESET_NAME_KEY['event-ready'],
});

const loadoutPreset = (loadoutId: LoadoutId): SavePreset => ({
  id: `loadout:${loadoutId}`, target: { kind: 'loadout', loadoutId }, group: 'loadout', nameKey: LOADOUT_NAME_KEY[loadoutId],
});

/**
 * Every preset the studio offers: two per dungeon (ready to enter, and cleared), one per
 * story event (ready for it), and the gear loadouts. The view names each one from its target.
 */
const listPresets = (): SavePreset[] => [
  ...all('dungeon').flatMap(dungeonPresets),
  ...all('check').filter(isStoryPoint).map(eventPreset),
  ...(Object.keys(LOADOUT_NAME_KEY) as LoadoutId[]).map(loadoutPreset),
];

export { listPresets };
