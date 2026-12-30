/* @layer bridge-wasm @kind logic */
import type { AtlasGraph, AtlasPassage } from '../atlas';
import { BY_FLUTE, BY_MIRROR } from './route.constants';

const passageBy = ({ passages }: AtlasGraph, by: number): AtlasPassage | null => {
  if (by === BY_MIRROR) return { kind: 'mirror', way: null };
  if (by <= BY_FLUTE) return { kind: 'flute', way: null, landing: BY_FLUTE - by };
  return by > 0 ? passages[by] ?? null : null;
};

export { passageBy };
