/* @layer shared-game @kind logic */
import type { RefToken } from '../../../tokens/parse-ref.type';
import type { Token } from '../../../types';

const refsOf = (tokens: Token[]): RefToken[] => tokens.filter((token) => token.t === 'ref');

export { refsOf };
