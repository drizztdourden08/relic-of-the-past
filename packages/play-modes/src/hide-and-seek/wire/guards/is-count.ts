/* @layer package @kind logic */
const isCount = (value: unknown): value is number => Number.isInteger(value) && Number(value) >= 0;

export { isCount };
