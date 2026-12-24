/* @layer renderer-components @kind logic */
import { partRootKey } from '../layout-roots';
import type { PartVisit } from './part-view.type';

const renamedVisits = (visits: readonly PartVisit[], from: string, to: string): readonly PartVisit[] => {
  const old = partRootKey(from);
  const moved = (key: string): string => (key === old ? partRootKey(to) : key);
  return visits.map(({ key, path, back }) => ({
    key: moved(key),
    path: path.map((place) => ({ ...place, rootKey: moved(place.rootKey) })),
    back: { ...back, rootKey: moved(back.rootKey) },
  }));
};

export { renamedVisits };
