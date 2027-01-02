/* @layer renderer-stores @kind logic */
const isPlain = (value: unknown): value is Record<string, unknown> => typeof value === 'object' && value !== null && Object.getPrototypeOf(value) === Object.prototype;

const sharedList = (before: readonly unknown[], now: readonly unknown[]): readonly unknown[] => {
  const parts = now.map((part, at) => sharedParts(before[at], part));
  return before.length === now.length && parts.every((part, at) => part === before[at]) ? before : parts;
};

const sharedFields = (before: Record<string, unknown>, now: Record<string, unknown>): Record<string, unknown> => {
  const names = Object.keys(now), parts = Object.fromEntries(names.map((name) => [name, sharedParts(before[name], now[name])]));
  return names.length === Object.keys(before).length && names.every((name) => parts[name] === before[name]) ? before : parts;
};

const sharedParts = <T>(before: unknown, now: T): T => {
  if (Array.isArray(before) && Array.isArray(now)) return sharedList(before, now) as T;
  return isPlain(before) && isPlain(now) ? sharedFields(before, now) as T : now;
};

export { sharedParts };
