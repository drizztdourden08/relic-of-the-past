/* @layer renderer-components @kind logic */
const swapColor = <T>(value: T, from: string, to: string): T => {
  if (value === from) return to as T;
  if (Array.isArray(value)) return value.map((entry: unknown) => swapColor(entry, from, to)) as T;
  if (typeof value !== 'object' || value === null) return value;
  return Object.fromEntries(Object.entries(value).map(([key, entry]) => [key, swapColor(entry, from, to)])) as T;
};

export { swapColor };
