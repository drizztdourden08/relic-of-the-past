/* @layer hub-core @kind logic */
import { sha256 } from '../auth/device-token';
import { HASH_CHARS, PLAYER_DIGITS, PLAYER_NAMES, PLAYER_PREFIX } from './names.constants';

const playerName = (userId: string, attempt = 0): string => {
  const first = Number.parseInt(sha256(userId).slice(0, HASH_CHARS), 16);
  const number = (first + attempt) % PLAYER_NAMES;
  return `${PLAYER_PREFIX}${String(number).padStart(PLAYER_DIGITS, '0')}`;
};

export { playerName };
