/* @layer package @kind logic */
import type { HideTable } from '../table/hide-table.type';
import { isFields, isText } from './guards';
import { readEvents } from './read-events';
import { readNames } from './read-names';
import { readSetup } from './read-setup';

const readTable = (value: unknown): HideTable | null => {
  if (!isFields(value) || !isText(value.id) || !isText(value.host)) return null;
  const setup = readSetup(value.setup);
  const events = readEvents(value.events);
  const ready = readNames(value.ready);
  if (setup === null || events === null || ready === null) return null;
  return { id: value.id, host: value.host, setup, events, ready };
};

export { readTable };
