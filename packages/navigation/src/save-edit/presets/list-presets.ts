/* @layer bridge-wasm @kind logic */
import { all, getDungeon } from '@rotp/game-data';
import type { CheckRecord, DungeonRecord } from '@rotp/game-data';
import { DUNGEON_ORDER } from '@rotp/randomizer';
import { dungeonWorld } from './dungeon-world';
import { LOADOUT_NAME_KEY, PRESET_NAME_KEY } from './presets.constants';
import type { LoadoutId, SavePreset } from './preset.type';

const dungeonPresets = (dungeon: DungeonRecord): SavePreset[] => {
  const group = dungeonWorld(dungeon);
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

const listPresets = (): SavePreset[] => [
  ...DUNGEON_ORDER.flatMap((id) => dungeonPresets(getDungeon(id))),
  ...all('check').filter(isStoryPoint).map(eventPreset),
  ...(Object.keys(LOADOUT_NAME_KEY) as LoadoutId[]).map(loadoutPreset),
];

export { listPresets };
