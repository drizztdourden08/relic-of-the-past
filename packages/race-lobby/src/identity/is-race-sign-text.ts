/* @layer packages @kind logic */
import { SIGNATURE_CONTEXT } from '@drizztdourden08/archipelia-lobby-protocol';
import { SIGNED_TYPES, SIGN_TEXT_MAX } from './identity.constants';

const isRaceSignText = (text: unknown): text is string => {
  if (typeof text !== 'string' || text.length > SIGN_TEXT_MAX) return false;
  const [context, type, nonce] = text.split('\n', 3);
  return context === SIGNATURE_CONTEXT && SIGNED_TYPES.has(type ?? '') && nonce !== undefined && nonce !== '';
};

export { isRaceSignText };
