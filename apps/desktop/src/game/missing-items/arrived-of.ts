/* @layer bridge-wasm @kind logic */
import type { ItemKey } from '@rotp/randomizer';

const arrivedOf = (given: readonly ItemKey[], stillMissing: readonly ItemKey[]): ItemKey[] => {
  const left = [...stillMissing];
  return given.filter((item) => {
    const at = left.indexOf(item);
    if (at >= 0) left.splice(at, 1);
    return at < 0;
  });
};

export { arrivedOf };
