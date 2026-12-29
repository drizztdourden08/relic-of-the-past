/* @layer shared-game @kind logic */

const partSuffixOf = (part: string): string => `_${part.replaceAll('-', '_')}`;

export { partSuffixOf };
