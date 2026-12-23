/* @layer renderer-components @kind logic */
import type { NameEntry, NameValue } from '@rotp/languages';

const isNameChanged = (entry: NameEntry | null, value: NameValue | null): boolean => (
  entry !== null && value !== null && entry.baseline !== null
    && JSON.stringify(entry.baseline) !== JSON.stringify(value)
);

export { isNameChanged };
