/* @layer shared-game @kind constants */
import type { NameDeclaration } from '../../variables/types';
import { declareName } from './declare-name';

const PLACE_NAMES: NameDeclaration[] = [
  declareName('hyrule', 'place', 'Hyrule'),
  declareName('hyrule-castle', 'place', 'Hyrule Castle', { places: ['dungeon-001', 'location-015', 'area-011'] }),
  declareName('kakariko-village', 'place', 'Kakariko Village', { places: ['location-017'] }),
  declareName('death-mountain', 'place', 'Death Mountain', { places: ['location-009', 'area-008'] }),
  declareName('lake-hylia', 'place', 'Lake Hylia', { places: ['location-018', 'area-013'] }),
  declareName('lost-woods', 'place', 'Lost Woods', { places: ['location-019', 'area-014'] }),
  declareName('sanctuary', 'place', 'Sanctuary', { places: ['location-023'] }),
  declareName('desert-of-mystery', 'place', 'Desert of Mystery', { places: ['location-010'] }),
  declareName('light-world', 'place', 'Light World', { places: ['region-002'] }),
  declareName('dark-world', 'place', 'Dark World'),
  declareName('pyramid-of-power', 'place', 'Pyramid of Power', { places: ['location-022'] }),
  declareName('village-of-outcasts', 'place', 'Village of Outcasts', { places: ['location-031'] }),
  declareName('eastern-palace', 'place', 'Eastern Palace', { places: ['dungeon-003', 'location-013'] }),
  declareName('desert-palace', 'place', 'Desert Palace', { places: ['dungeon-004', 'location-011'] }),
  declareName('tower-of-hera', 'place', 'Tower of Hera', { places: ['dungeon-005', 'location-029'] }),
  declareName('palace-of-darkness', 'place', 'Palace of Darkness', { places: ['dungeon-006', 'location-021'] }),
  declareName('swamp-palace', 'place', 'Swamp Palace', { places: ['dungeon-007', 'location-027'] }),
  declareName('skull-woods', 'place', 'Skull Woods', { places: ['dungeon-008', 'location-024'] }),
  declareName('thieves-town', 'place', "Thieves' Town", { places: ['dungeon-009', 'location-028'] }),
  declareName('ice-palace', 'place', 'Ice Palace', { places: ['dungeon-010', 'location-016'] }),
  declareName('misery-mire', 'place', 'Misery Mire', { places: ['dungeon-011', 'location-020'] }),
  declareName('turtle-rock', 'place', 'Turtle Rock', { places: ['dungeon-012', 'location-030'] }),
  declareName('ganons-tower', 'place', "Ganon's Tower", { places: ['dungeon-013', 'location-014'] }),
];

export { PLACE_NAMES };
