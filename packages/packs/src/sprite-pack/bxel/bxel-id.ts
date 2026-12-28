/* @layer shared-storage @kind logic */
import { BXEL_ID_ALPHABET, BXEL_ID_LENGTH, BXEL_ID_PREFIX } from './bxel.constants';

const bxelId = (kind: keyof typeof BXEL_ID_PREFIX): string => {
  const bytes = crypto.getRandomValues(new Uint8Array(BXEL_ID_LENGTH));
  const text = Array.from(bytes, (byte) => BXEL_ID_ALPHABET[byte % BXEL_ID_ALPHABET.length]).join('');
  return `${BXEL_ID_PREFIX[kind]}_${text}`;
};

export { bxelId };
