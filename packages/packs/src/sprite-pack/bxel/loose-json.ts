/* @layer shared-storage @kind logic */
const looseJson = {
  field: (value: unknown, key: string): unknown =>
    (typeof value === 'object' && value !== null && !Array.isArray(value) ? Reflect.get(value, key) : undefined),
  list: (value: unknown): unknown[] => (Array.isArray(value) ? value : []),
  text: (value: unknown): string => (typeof value === 'string' ? value : ''),
  whole: (value: unknown): number => (Number.isSafeInteger(value) ? Number(value) : 0),
  values: (value: unknown): unknown[] => (typeof value === 'object' && value !== null ? Object.values(value) : []),
};

export { looseJson };
