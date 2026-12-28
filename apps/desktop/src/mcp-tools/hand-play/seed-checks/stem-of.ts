/* @layer renderer-app @kind logic */
const stemOf = (name: string): string => name.replace(/ \d+$/, '');

export { stemOf };
