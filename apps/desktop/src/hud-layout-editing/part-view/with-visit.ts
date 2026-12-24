/* @layer renderer-components @kind logic */
import type { PartVisit } from './part-view.type';

const withVisit = (visits: readonly PartVisit[], next: PartVisit): readonly PartVisit[] => {
  const at = visits.findIndex(({ key }) => key === next.key);
  return at < 0 ? [...visits, next] : visits.slice(0, at + 1);
};

export { withVisit };
