/* @layer renderer-components @kind logic */
import { factsForEntry } from '@rotp/design/packs';

const entrySpeakerOf = (id: number): string => {
  const { by, who, where } = factsForEntry(id);
  if (where.length > 0) return where;
  return by === 'actor' || by === 'item' ? who : '';
};

export { entrySpeakerOf };
