/* @layer packages @kind constants */
import { FACT } from '../block/race-block.constants';
import type { ArchipeliaWorldFile, WorldPlay } from './world.type';

const WORLD_FILE = 'archipelia.world.json';

const WORLD_FORMAT = 1;

const RACE_PLAY: WorldPlay = {
  play: 'race',
  rooms: ['self'],
  finish: { label: 'Triforce Room', description: 'The race ends when the picture begins to fade before the Triforce Room.' },
  reports: [
    { index: 0, label: 'Checks', kind: 'count' },
    { index: 1, label: 'Checks in all', kind: 'count' },
  ],
};

const SEEK_PLAY: WorldPlay = { play: 'seek', rooms: ['self'], reports: [] };

const WORLD_FACTS: ArchipeliaWorldFile['facts'] = [
  { name: FACT.rom, label: 'SHA-1 of the ROM', description: 'All racers play the same release of the game.' },
  { name: FACT.race, label: 'Race code', description: 'The same code means the same rules and the same items.' },
  { name: FACT.palace, label: 'Extra dungeon', description: 'yes when the race has the extra dungeon, which needs a second ROM.' },
];

const RULES_LABEL = 'Race rules';

export { RACE_PLAY, RULES_LABEL, SEEK_PLAY, WORLD_FACTS, WORLD_FILE, WORLD_FORMAT };
