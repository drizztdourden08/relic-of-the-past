/* @layer renderer-components @kind logic */
import type { NameIndex } from '@rotp/languages';

const nameEntryOf = (index: NameIndex, nameKey: string | null) => {
  const entry = nameKey === null ? null : (index.get(nameKey) ?? null);
  const value = entry?.layers[0]?.value ?? null;
  const declaration = entry?.declaration ?? null;
  return { entry, value, declaration };
};

export { nameEntryOf };
