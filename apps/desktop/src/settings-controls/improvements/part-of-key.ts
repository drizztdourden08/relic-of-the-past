/* @layer renderer-app @kind logic */
import { PART_GROUPS } from '@rotp/features';
import type { PicturePart } from '@rotp/features';
import { PARTS_PREFIX } from './improvement-keys.constants';

const isPart = (name: string): name is PicturePart => name in PART_GROUPS;

const partOfKey = (key: string): PicturePart | null => {
  const name = key.startsWith(PARTS_PREFIX) ? key.slice(PARTS_PREFIX.length) : '';
  return isPart(name) ? name : null;
};

export { partOfKey };
