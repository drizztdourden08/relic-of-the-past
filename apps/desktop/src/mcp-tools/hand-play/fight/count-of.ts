/* @layer renderer-app @kind logic */
import type { LiveSprite } from '@rotp/game-core';

const countOf = (parts: readonly LiveSprite[], ...types: number[]): number =>
  parts.filter(({ type }) => types.includes(type)).length;

export { countOf };
