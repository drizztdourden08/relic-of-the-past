/* @layer package @kind logic */
const isTime = (value: unknown): value is number => typeof value === 'number' && Number.isFinite(value);

export { isTime };
