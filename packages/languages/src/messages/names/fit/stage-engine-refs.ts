/* @layer shared-game @kind logic */
import type { Token } from '../../types';
import { NUMBER_KEY, PLAYER_NAME_KEY } from '../../variables/builtin';

const stageEngineRefs = (tokens: Token[]): Token[] => tokens.map((token): Token => {
  if (token.t !== 'ref') return token;
  if (token.key === PLAYER_NAME_KEY) return { t: 'var', name: 'player-name' };
  return token.key === NUMBER_KEY ? { t: 'var', name: 'number' } : token;
});

export { stageEngineRefs };
