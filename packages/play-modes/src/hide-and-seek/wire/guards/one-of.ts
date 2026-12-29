/* @layer package @kind logic */
const oneOf = <T extends string>(value: unknown, choices: readonly T[]): T | null => choices.find((choice) => choice === value) ?? null;

export { oneOf };
