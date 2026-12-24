/* @layer renderer-components @kind logic */
import type { Token } from '@rotp/languages';
import { signatureOf } from '../../editor-ui/tokens-signature';

const sameTokens = (left: Token[], right: Token[]): boolean =>
  left === right || signatureOf(left) === signatureOf(right);

export { sameTokens };
