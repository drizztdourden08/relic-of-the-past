/* @layer renderer-components @kind logic */
import type { ModHudValues } from '@rotp/mods';

const splitValues = (values: ModHudValues): { numbers: Record<string, number>; texts: Record<string, string> } => {
  const numbers: Record<string, number> = {};
  const texts: Record<string, string> = {};
  Object.entries(values).forEach(([name, value]) => {
    if (typeof value === 'number') numbers[name] = value;
    else texts[name] = value;
  });
  return { numbers, texts };
};

export { splitValues };
