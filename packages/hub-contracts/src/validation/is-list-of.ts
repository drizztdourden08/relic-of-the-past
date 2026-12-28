/* @layer shared-storage @kind logic */
const isListOf = (value: unknown, max: number, isOne: (item: unknown) => boolean): boolean =>
  Array.isArray(value) && value.length <= max && value.every(isOne);

export { isListOf };
