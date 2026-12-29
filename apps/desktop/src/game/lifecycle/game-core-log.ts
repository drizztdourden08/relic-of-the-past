/* @layer bridge-wasm @kind logic */
import type { CoreLog } from '@drizztdourden08/brock-port-kit/renderer';
import { activeRace } from '../race/active-race';
import { log } from '../../log-bus';
import { SEED_LINES } from './game-core-log.constants';

const gameCoreLog: CoreLog = (text, level) => {
  if (level !== 'error' && text.startsWith(SEED_LINES) && activeRace() !== undefined) return;
  log.core(text, level === 'error' ? 'error' : 'info');
};

export { gameCoreLog };
