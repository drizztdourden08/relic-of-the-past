/* @layer bridge-wasm @kind logic */
const textOf = (error: unknown): string => (error instanceof Error ? error.message : String(error));

export { textOf };
