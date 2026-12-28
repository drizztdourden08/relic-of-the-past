/* @layer bridge-wasm @kind constants */
import type { SimDoor } from '../../simulation/types/interactable.type';

const OUTER_DEPTH = 7;
const INNER_FROM = 20;
const INNER_DEPTH = 24;

const DOOR_WORDS: Readonly<Record<SimDoor['kind'], string>> = {
  'normal': 'shut door', 'small-key': 'small-key door', 'big-key': 'big-key door', 'bombable': 'bombable wall', 'shutter': 'shutter',
  'switch': 'switch door', 'trap': 'trap door',
};

const DOOR_ITEMS: Readonly<Partial<Record<SimDoor['kind'], string>>> = {
  'small-key': 'small key', 'big-key': 'big key', 'bombable': 'Bombs',
};

export { DOOR_ITEMS, DOOR_WORDS, INNER_DEPTH, INNER_FROM, OUTER_DEPTH };
